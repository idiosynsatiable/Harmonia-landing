// Google Analytics 4 (GA4) - Harmonia Sound Healing App
// Replace 'G-XXXXXXXXXX' with your actual GA4 Measurement ID

// Initialize Google Analytics
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXXXX', {
  'page_title': document.title,
  'page_location': window.location.href
});

// Track CTA button clicks
document.addEventListener('DOMContentLoaded', function() {
  // Track Download button clicks
  document.querySelectorAll('a[href*="play.google.com"]').forEach(button => {
    button.addEventListener('click', function() {
      gtag('event', 'click', {
        'event_category': 'CTA',
        'event_label': 'Download Android',
        'value': 1
      });
    });
  });

  // Track App Store button clicks
  document.querySelectorAll('a[href*="apps.apple.com"]').forEach(button => {
    button.addEventListener('click', function() {
      gtag('event', 'click', {
        'event_category': 'CTA',
        'event_label': 'Download iOS',
        'value': 1
      });
    });
  });

  // Track pricing card interactions
  document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('click', function() {
      const planName = this.querySelector('h3').textContent;
      gtag('event', 'view_item', {
        'event_category': 'Pricing',
        'event_label': planName,
        'value': 1
      });
    });
  });

  // Track scroll depth
  let scrollDepth = 0;
  window.addEventListener('scroll', function() {
    const currentScroll = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight * 100;
    if (currentScroll > scrollDepth) {
      scrollDepth = Math.floor(currentScroll / 25) * 25; // Track at 25%, 50%, 75%, 100%
      if (scrollDepth > 0 && scrollDepth <= 100) {
        gtag('event', 'scroll', {
          'event_category': 'Engagement',
          'event_label': `Scroll ${scrollDepth}%`,
          'value': scrollDepth
        });
      }
    }
  });

  // Track feature card views (Intersection Observer)
  const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const featureName = entry.target.querySelector('h3').textContent;
        gtag('event', 'view_item', {
          'event_category': 'Features',
          'event_label': featureName,
          'value': 1
        });
        featureObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.feature-card').forEach(card => {
    featureObserver.observe(card);
  });

  // Track time on page
  let startTime = Date.now();
  window.addEventListener('beforeunload', function() {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    gtag('event', 'timing_complete', {
      'name': 'page_view_duration',
      'value': timeSpent,
      'event_category': 'Engagement'
    });
  });

  console.log('✅ Harmonia Analytics initialized');
});

// Track outbound links
document.addEventListener('click', function(event) {
  const link = event.target.closest('a');
  if (link && link.hostname !== window.location.hostname) {
    gtag('event', 'click', {
      'event_category': 'Outbound Link',
      'event_label': link.href,
      'transport_type': 'beacon'
    });
  }
});
