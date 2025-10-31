/**
 * 브라우저 알림 유틸리티
 */

export class NotificationManager {
  private static instance: NotificationManager;
  private permission: NotificationPermission = 'default';

  private constructor() {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      this.permission = Notification.permission;
    }
  }

  static getInstance(): NotificationManager {
    if (!NotificationManager.instance) {
      NotificationManager.instance = new NotificationManager();
    }
    return NotificationManager.instance;
  }

  /**
   * 브라우저 알림이 지원되는지 확인
   */
  isSupported(): boolean {
    return typeof window !== 'undefined' && 'Notification' in window;
  }

  /**
   * 현재 알림 권한 상태
   */
  getPermission(): NotificationPermission {
    return this.permission;
  }

  /**
   * 알림 권한 요청
   */
  async requestPermission(): Promise<NotificationPermission> {
    if (!this.isSupported()) {
      console.warn('Browser notifications are not supported');
      return 'denied';
    }

    if (this.permission === 'granted') {
      return 'granted';
    }

    try {
      const permission = await Notification.requestPermission();
      this.permission = permission;
      return permission;
    } catch (error) {
      console.error('Failed to request notification permission:', error);
      return 'denied';
    }
  }

  /**
   * 알림 표시
   */
  async notify(title: string, options?: NotificationOptions): Promise<Notification | null> {
    if (!this.isSupported()) {
      return null;
    }

    // 권한이 없으면 요청
    if (this.permission !== 'granted') {
      const permission = await this.requestPermission();
      if (permission !== 'granted') {
        return null;
      }
    }

    try {
      const notification = new Notification(title, {
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        ...options
      });

      return notification;
    } catch (error) {
      console.error('Failed to show notification:', error);
      return null;
    }
  }

  /**
   * 분석 완료 알림
   */
  async notifyAnalysisComplete(examId: string): Promise<void> {
    const notification = await this.notify('✅ 분석 완료!', {
      body: '시험지 분석이 완료되었습니다. 보고서를 확인하세요.',
      tag: `analysis-complete-${examId}`,
      requireInteraction: true,
      data: { examId, type: 'analysis-complete' }
    });

    if (notification) {
      notification.onclick = () => {
        window.focus();
        notification.close();
      };
    }
  }

  /**
   * 분석 지연 알림 (10분 초과)
   */
  async notifyAnalysisDelay(examId: string): Promise<void> {
    await this.notify('⏰ 분석 시간 초과', {
      body: '분석이 예상보다 오래 걸리고 있습니다. 조금만 더 기다려주세요.',
      tag: `analysis-delay-${examId}`,
      data: { examId, type: 'analysis-delay' }
    });
  }

  /**
   * 분석 실패 알림
   */
  async notifyAnalysisError(examId: string, error?: string): Promise<void> {
    await this.notify('❌ 분석 실패', {
      body: error || '분석 중 오류가 발생했습니다. 다시 시도해주세요.',
      tag: `analysis-error-${examId}`,
      requireInteraction: true,
      data: { examId, type: 'analysis-error' }
    });
  }
}

// 싱글톤 인스턴스 export
export const notificationManager = NotificationManager.getInstance();

