document.addEventListener('DOMContentLoaded', () => {
    
    // Form Submissions
    const forms = document.querySelectorAll('.lead-form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app we'd trigger an AJAX request. Here we show a success message.
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Request Sent!';
            btn.style.backgroundColor = '#10b981'; // Success green
            
            setTimeout(() => {
                form.reset();
                btn.innerHTML = originalText;
                btn.style.backgroundColor = '';
                alert("Thank you! We've received your request and will contact you immediately.");
            }, 2000);
        });
    });

    // Reviews Slider Data
    const reviews = [
        {
            text: "Fast response and fixed my car at home. Super convenient. They arrived in 30 minutes! Highly recommend Eivi.",
            author: "Jason M. - Garland",
            rating: 5
        },
        {
            text: "Best mechanic in DFW. Honest, reliable, and didn't try to upsell me. The ease of them coming to me is unmatched.",
            author: "Sarah L. - Dallas",
            rating: 5
        },
        {
            text: "They handled my engine swap perfectly. I was stressed about towing, but they did the work right in my driveway.",
            author: "Marcus T. - Richardson",
            rating: 5
        },
        {
            text: "Car broke down at 11 PM on a Sunday. No one else answered. Eivi was there in 45 minutes and got me running.",
            author: "Emily R. - Mesquite",
            rating: 5
        }
    ];

    const track = document.getElementById('reviewsTrack');
    
    // Populate Reviews
    reviews.forEach(review => {
        const slide = document.createElement('div');
        slide.className = 'review-slide';
        const initial = review.author.charAt(0);
        slide.innerHTML = `
            <div class="google-review-card">
                <div class="gr-header">
                    <div class="gr-avatar">${initial}</div>
                    <div class="gr-user-info">
                        <div class="gr-author">${review.author}</div>
                        <div class="gr-date">A few days ago</div>
                    </div>
                    <div class="gr-logo"><i class="fa-brands fa-google"></i></div>
                </div>
                <div class="gr-stars">
                    ${'<i class="fa-solid fa-star"></i>'.repeat(review.rating)}
                </div>
                <p class="gr-text">${review.text}</p>
            </div>
        `;
        track.appendChild(slide);
    });

    // Slider Logic
    let currentSlide = 0;
    const slides = document.querySelectorAll('.review-slide');
    const totalSlides = slides.length;
    
    document.getElementById('nextReview').addEventListener('click', () => {
        if(currentSlide < totalSlides - 1) {
            currentSlide++;
            updateSlider();
        } else {
            currentSlide = 0;
            updateSlider();
        }
    });

    document.getElementById('prevReview').addEventListener('click', () => {
        if(currentSlide > 0) {
            currentSlide--;
            updateSlider();
        } else {
            currentSlide = totalSlides - 1;
            updateSlider();
        }
    });

    function updateSlider() {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    // Auto Advance Slider
    setInterval(() => {
        if(currentSlide < totalSlides - 1) {
            currentSlide++;
        } else {
            currentSlide = 0;
        }
        updateSlider();
    }, 5000);

    // Scroll Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));
});
