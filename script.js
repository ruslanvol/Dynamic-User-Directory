$(document).ready(function() {
    const $grid = $('#user-container');
    const $counter = $('#favorites-count');
    let totalFavorites = 0;

    if (localStorage.getItem('my_saved_html')) {
        $grid.html(localStorage.getItem('my_saved_html'));
        totalFavorites = parseInt(localStorage.getItem('my_fav_count')) || 0;
        updateUI();
    } else {
        loadUsers(10);
    }

    function loadUsers(count) {
        $.ajax({
            url: 'https://randomuser.me/api/?results=' + count,
            dataType: 'json',
            success: function(data) {
                $.each(data.results, function(i, user) {
                    let card = `
                        <div class="col-md-4 col-sm-6 mb-4 user-card">
                            <div class="card h-100 shadow-sm text-center pt-4">
                                <img src="${user.picture.large}" class="rounded-circle mx-auto border p-1" style="width: 120px; height: 120px; object-fit: cover;" alt="User">
                                <div class="card-body">
                                    <h5 class="card-title fw-bold">${user.name.first} ${user.name.last}</h5>
                                    <p class="card-text text-muted small">
                                        Age: ${user.dob.age} • Gender: ${user.gender} <br>
                                        ${user.email}
                                    </p>
                                    <button class="btn btn-outline-danger btn-sm fav-btn px-4 mt-2">
                                        ❤️ Add to Favorites
                                    </button>
                                </div>
                            </div>
                        </div>`;
                    $grid.append(card);
                });
                
                saveData();
                initSortable();
            }
        });
    }

    $(window).scroll(function() {
        if ($(window).scrollTop() + $(window).height() > $(document).height() - 100) {
            loadUsers(10); 
        }
    });

    $('body').on('click', '.fav-btn', function() {
        let btn = $(this);
        
        if (btn.hasClass('active')) {
            btn.removeClass('active btn-danger').addClass('btn-outline-danger');
            btn.text('❤️ Add to Favorites');
            totalFavorites--;
        } else {
            btn.addClass('active btn-danger').removeClass('btn-outline-danger');
            btn.text('💔 Remove');
            totalFavorites++;
        }
        
        $counter.text(totalFavorites);
        saveData();
    });

    function initSortable() {
        $grid.sortable({
            placeholder: "ui-state-highlight",
            stop: function() {
                saveData();
            }
        });
    }

    function updateUI() {
        $counter.text(totalFavorites);
        initSortable();
    }

    function saveData() {
        localStorage.setItem('my_saved_html', $grid.html());
        localStorage.setItem('my_fav_count', totalFavorites);
    }
});