// AvianPulse IoT - AI Risk & Incident Alert Service
// Veterinary Rule-Base, Threshold Management, and Non-Diagnostic Clinical Heuristics

import { INITIAL_ALERTS } from '../data/demoData.js';

class AlertService {
  constructor() {
    this.alerts = [...INITIAL_ALERTS];
    this.subscribers = new Set();
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    callback(this.getAlerts());
    return () => this.subscribers.delete(callback);
  }

  notify() {
    const alerts = this.getAlerts();
    this.subscribers.forEach(cb => {
      try {
        cb(alerts);
      } catch (err) {
        console.error('Alert subscriber error:', err);
      }
    });
  }

  getAlerts() {
    return [...this.alerts];
  }

  getPendingCount() {
    return this.alerts.filter(a => !a.acknowledged).length;
  }

  acknowledgeAlert(alertId) {
    const alert = this.alerts.find(a => a.id === alertId);
    if (alert) {
      alert.acknowledged = true;
      alert.acknowledgedAt = new Date().toISOString();
      this.notify();
      return true;
    }
    return false;
  }

  markChecked(alertId) {
    const alert = this.alerts.find(a => a.id === alertId);
    if (alert) {
      alert.checked = true;
      this.notify();
      return true;
    }
    return false;
  }

  exportAuditCSV() {
    const headers = "Alert_ID,Timestamp,Trigger_Source,Metric_Recorded,Severity,Clinical_Impact,Veterinary_Recommendation,Acknowledged";
    const rows = this.alerts.map(a => 
      `"${a.id}","${a.time}","${a.trigger}","${a.recordedValue}","${a.severity}","${a.impact.replace(/"/g, '""')}","${a.recommendation.replace(/"/g, '""')}","${a.acknowledged ? 'YES' : 'NO'}"`
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `AvianPulse_Microclimate_Alert_Log_Day28_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export const alertService = new AlertService();
