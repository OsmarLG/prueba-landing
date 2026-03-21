// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal animations on scroll
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

reveals.forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index * 60, 260)}ms`;
  observer.observe(el);
});

// Demo tabs functionality
const demoTabs = document.querySelectorAll('.demo-tab');
const agentCards = document.querySelectorAll('.agent-card');
const demoStats = document.querySelector('.demo-stats');

if (demoTabs.length > 0) {
  demoTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      // Remove active class from all tabs
      demoTabs.forEach(t => t.classList.remove('active'));
      
      // Add active class to clicked tab
      this.classList.add('active');
      
      // Simulate different views based on tab
      const tabText = this.textContent.trim();
      
      if (tabText === 'Actividad en Tiempo Real') {
        // Update agent statuses to show activity
        agentCards.forEach(card => {
          const agentName = card.querySelector('h4').textContent;
          const statusP = card.querySelector('p');
          
          // Simulate different activities
          const activities = {
            'Agente Ventas': 'Cerrando venta #142',
            'Agente Contenido': 'Redactando blog post',
            'Agente Email': 'Respondiendo a cliente VIP',
            'Agente Análisis': 'Generando reporte diario'
          };
          
          if (activities[agentName]) {
            statusP.textContent = activities[agentName];
          }
          
          // Add pulsing animation
          const statusIndicator = card.querySelector('.agent-status');
          statusIndicator.style.animation = 'pulse 1s infinite';
        });
        
        // Update stats
        if (demoStats) {
          const statValues = demoStats.querySelectorAll('h3');
          if (statValues.length >= 4) {
            statValues[0].textContent = '156';
            statValues[1].textContent = '35';
            statValues[2].textContent = '98%';
            statValues[3].textContent = '4.1h';
          }
        }
      } else if (tabText === 'Métricas') {
        // Show metrics view
        agentCards.forEach(card => {
          const agentName = card.querySelector('h4').textContent;
          const statusP = card.querySelector('p');
          
          // Simulate metrics
          const metrics = {
            'Agente Ventas': 'Eficiencia: 92%',
            'Agente Contenido': 'Engagement: +45%',
            'Agente Email': 'Tiempo respuesta: 12min',
            'Agente Análisis': 'Precisión: 99.7%'
          };
          
          if (metrics[agentName]) {
            statusP.textContent = metrics[agentName];
          }
          
          // Remove pulsing animation
          const statusIndicator = card.querySelector('.agent-status');
          statusIndicator.style.animation = 'none';
        });
        
        // Update stats to show trends
        if (demoStats) {
          const statValues = demoStats.querySelectorAll('h3');
          const statLabels = demoStats.querySelectorAll('p');
          if (statValues.length >= 4 && statLabels.length >= 4) {
            statValues[0].textContent = '+24%';
            statValues[1].textContent = '+18%';
            statValues[2].textContent = '+5.2%';
            statValues[3].textContent = '-32%';
            
            statLabels[0].textContent = 'Crecimiento mensual';
            statLabels[1].textContent = 'Satisfacción cliente';
            statLabels[2].textContent = 'Eficiencia';
            statLabels[3].textContent = 'Tiempo manual';
          }
        }
      } else {
        // Default dashboard view
        agentCards.forEach(card => {
          const agentName = card.querySelector('h4').textContent;
          const statusP = card.querySelector('p');
          
          // Reset to default status
          const defaultStatus = {
            'Agente Ventas': 'Procesando leads',
            'Agente Contenido': 'Creando posts',
            'Agente Email': 'Respondiendo consultas',
            'Agente Análisis': 'Generando reportes'
          };
          
          if (defaultStatus[agentName]) {
            statusP.textContent = defaultStatus[agentName];
          }
          
          // Reset animation
          const statusIndicator = card.querySelector('.agent-status');
          statusIndicator.style.animation = 'pulse 2s infinite';
        });
        
        // Reset stats
        if (demoStats) {
          const statValues = demoStats.querySelectorAll('h3');
          const statLabels = demoStats.querySelectorAll('p');
          if (statValues.length >= 4 && statLabels.length >= 4) {
            statValues[0].textContent = '142';
            statValues[1].textContent = '28';
            statValues[2].textContent = '96%';
            statValues[3].textContent = '3.2h';
            
            statLabels[0].textContent = 'Leads procesados hoy';
            statLabels[1].textContent = 'Contenidos creados';
            statLabels[2].textContent = 'Tareas completadas';
            statLabels[3].textContent = 'Tiempo ahorrado';
          }
        }
      }
    });
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Add hover effect to service cards
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    const icon = this.querySelector('.service-icon i');
    if (icon) {
      icon.style.transform = 'scale(1.1) rotate(5deg)';
      icon.style.transition = 'transform 0.3s ease';
    }
  });
  
  card.addEventListener('mouseleave', function() {
    const icon = this.querySelector('.service-icon i');
    if (icon) {
      icon.style.transform = 'scale(1) rotate(0deg)';
    }
  });
});

// Simulate live updating metrics (every 10 seconds)
setInterval(() => {
  if (document.querySelector('.demo-tab.active')?.textContent.trim() === 'Dashboard Agentes') {
    const stats = document.querySelectorAll('.demo-stats .stat h3');
    if (stats.length >= 4) {
      // Random small increments to simulate live data
      const currentLeads = parseInt(stats[0].textContent) || 142;
      const currentContent = parseInt(stats[1].textContent) || 28;
      const currentTasks = parseFloat(stats[2].textContent) || 96;
      const currentTime = parseFloat(stats[3].textContent) || 3.2;
      
      stats[0].textContent = Math.min(currentLeads + Math.floor(Math.random() * 3), 200);
      stats[1].textContent = Math.min(currentContent + Math.floor(Math.random() * 2), 40);
      stats[2].textContent = (Math.min(currentTasks + Math.random() * 0.5, 99.9)).toFixed(1) + '%';
      stats[3].textContent = (currentTime + Math.random() * 0.2).toFixed(1) + 'h';
    }
  }
}, 10000);

// Add loading animation to CTA buttons
const ctaButtons = document.querySelectorAll('.cta-buttons .btn');
ctaButtons.forEach(button => {
  button.addEventListener('click', function(e) {
    if (this.getAttribute('href') === '#') {
      e.preventDefault();
      
      const originalText = this.innerHTML;
      const icon = this.querySelector('i');
      const originalIconClass = icon ? icon.className : '';
      
      // Show loading state
      this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
      this.style.pointerEvents = 'none';
      
      // Simulate API call
      setTimeout(() => {
        // Show success state
        this.innerHTML = '<i class="fas fa-check-circle"></i> ¡Solicitud enviada!';
        this.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        // Reset after 3 seconds
        setTimeout(() => {
          this.innerHTML = originalText;
          this.style.background = '';
          this.style.pointerEvents = 'auto';
        }, 3000);
      }, 1500);
    }
  });
});

// Initialize with some random agent activity
setTimeout(() => {
  if (agentCards.length > 0) {
    const randomIndex = Math.floor(Math.random() * agentCards.length);
    const randomCard = agentCards[randomIndex];
    const statusP = randomCard.querySelector('p');
    const originalText = statusP.textContent;
    
    // Temporarily show "Completando tarea..."
    statusP.textContent = 'Completando tarea...';
    statusP.style.color = 'var(--primary)';
    
    setTimeout(() => {
      statusP.textContent = originalText;
      statusP.style.color = '';
    }, 2000);
  }
}, 5000);