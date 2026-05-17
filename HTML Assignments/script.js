document.querySelector('.workshop').addEventListener('submit', function(event) {
            event.preventDefault(); // предотвратить перезагрузку

            const searchValue = document.querySelector('.search').value.toLowerCase();
            const categoryValue = document.querySelector('#category').value;
            const typeValue = document.querySelector('#type').value;

            const cards = document.querySelectorAll('.card');

            cards.forEach(card => {
                const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
                const category = card.getAttribute('data-category');
                const type = card.getAttribute('data-type');

                const matchSearch = title.includes(searchValue);
                const matchCategory = categoryValue === 'all' || category === categoryValue;
                const matchType = typeValue === 'all' || type === typeValue;

                if (matchSearch && matchCategory && matchType) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
        
document.querySelector('.Workshop').addEventListener('submit', function(e) {
        e.preventDefault();

        const searchValue = document.querySelector('.search').value.trim().toLowerCase();
        const selectedCategory = document.getElementById('cat').value;
        const selectedType = document.getElementById('type').value;

        document.querySelectorAll('.job-card').forEach(card => {
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            const category = card.getAttribute('data-category');
            const type = card.getAttribute('data-type');

            const matchesTitle = title.includes(searchValue);
            const matchesCategory = selectedCategory === 'all' || category === selectedCategory;
            const matchesType = selectedType === 'all' || type === selectedType;

            if (matchesTitle && matchesCategory && matchesType) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });