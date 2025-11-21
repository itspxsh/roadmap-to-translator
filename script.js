document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.checklist li');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    // Load saved state
    loadState();

    // Add click listeners
    items.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('completed');
            saveState();
            updateProgress();
        });
    });

    function updateProgress() {
        const total = items.length;
        const completed = document.querySelectorAll('.checklist li.completed').length;
        const percentage = Math.round((completed / total) * 100);

        progressBar.style.width = `${percentage}%`;
        progressText.textContent = `${percentage}%`;
        
        // Celebrate completion
        if (percentage === 100) {
            progressText.textContent = "100% - You represent Excellence! 🎉";
        }
    }

    function saveState() {
        const completedIds = [];
        document.querySelectorAll('.checklist li.completed').forEach(item => {
            completedIds.push(item.getAttribute('data-id'));
        });
        localStorage.setItem('roadmapProgress', JSON.stringify(completedIds));
    }

    function loadState() {
        const saved = JSON.parse(localStorage.getItem('roadmapProgress'));
        if (saved) {
            saved.forEach(id => {
                const item = document.querySelector(`li[data-id="${id}"]`);
                if (item) {
                    item.classList.add('completed');
                }
            });
        }
        updateProgress();
    }
});

function resetProgress() {
    if(confirm("Are you sure you want to reset your progress?")) {
        localStorage.removeItem('roadmapProgress');
        location.reload();
    }
}