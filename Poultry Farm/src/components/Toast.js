// AvianPulse IoT - Interactive Notification Toast System

export function showToast(title, message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const typeStyles = {
    success: 'bg-primary text-on-primary border-secondary',
    warning: 'bg-tertiary-container text-on-tertiary-container border-tertiary-fixed',
    error: 'bg-error text-on-error border-error-container',
    info: 'bg-surface-container-highest text-on-surface border-outline'
  };

  const iconName = {
    success: 'check_circle',
    warning: 'warning',
    error: 'error',
    info: 'info'
  }[type] || 'info';

  toast.className = `pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-xl border-2 border-[#33272a] transition-all duration-300 transform translate-y-4 opacity-0 max-w-md ${typeStyles[type] || typeStyles.success}`;
  
  toast.innerHTML = `
    <span class="material-symbols-outlined text-[22px] shrink-0 mt-0.5">${iconName}</span>
    <div class="flex flex-col flex-1">
      <span class="font-label-md text-label-md font-bold leading-tight">${title}</span>
      <span class="font-body-sm text-body-sm opacity-90 mt-0.5">${message}</span>
    </div>
    <button class="shrink-0 p-1 opacity-70 hover:opacity-100 transition-opacity" onclick="this.parentElement.remove()">
      <span class="material-symbols-outlined text-[16px]">close</span>
    </button>
  `;

  container.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  });

  // Auto dismiss after 4.5 seconds
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4500);
}
