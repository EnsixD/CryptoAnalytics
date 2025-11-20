"use client";

import {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
  useRef,
} from "react";
import { Bell, X, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: Date;
  read: boolean;
  priority: "low" | "medium" | "high";
}

export interface ToastNotification extends Omit<Notification, "read"> {
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Context для управления уведомлениями
interface NotificationContextType {
  notifications: Notification[];
  toasts: ToastNotification[];
  addNotification: (
    notification: Omit<Notification, "id" | "timestamp" | "read">
  ) => void;
  addToast: (toast: Omit<ToastNotification, "id" | "timestamp">) => void;
  removeNotification: (id: string) => void;
  removeToast: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
  clearAllToasts: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

// Провайдер уведомлений
export function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const addNotification = useCallback(
    (notification: Omit<Notification, "id" | "timestamp" | "read">) => {
      const newNotification: Notification = {
        ...notification,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date(),
        read: false,
      };

      setNotifications((prev) => [newNotification, ...prev.slice(0, 49)]);
    },
    []
  );

  const addToast = useCallback(
    (toast: Omit<ToastNotification, "id" | "timestamp">) => {
      const newToast: ToastNotification = {
        ...toast,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date(),
        duration: toast.duration || 5000,
      };

      setToasts((prev) => [newToast, ...prev.slice(0, 4)]); // Максимум 5 тостов одновременно
    },
    []
  );

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const clearAllToasts = useCallback(() => {
    setToasts([]);
  }, []);

  const contextValue: NotificationContextType = {
    notifications,
    toasts,
    addNotification,
    addToast,
    removeNotification,
    removeToast,
    markAsRead,
    markAllAsRead,
    clearAll,
    clearAllToasts,
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </NotificationContext.Provider>
  );
}

// Хук для использования уведомлений
export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error(
      "useNotifications must be used within a NotificationProvider"
    );
  }
  return context;
}

// Компонент Toast
interface ToastContainerProps {
  toasts: ToastNotification[];
  onRemoveToast: (id: string) => void;
}

function ToastContainer({ toasts, onRemoveToast }: ToastContainerProps) {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-h-screen overflow-hidden">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onClose={onRemoveToast} />
      ))}
    </div>
  );
}

function Toast({
  toast,
  onClose,
}: {
  toast: ToastNotification;
  onClose: (id: string) => void;
}) {
  useEffect(() => {
    if (toast.duration) {
      const timer = setTimeout(() => {
        onClose(toast.id);
      }, toast.duration);

      return () => clearTimeout(timer);
    }
  }, [toast.id, toast.duration, onClose]);

  const getIcon = () => {
    switch (toast.type) {
      case "success":
        return "🎯";
      case "warning":
        return "⚠️";
      case "error":
        return "🚨";
      default:
        return "ℹ️";
    }
  };

  const getStyles = () => {
    const baseStyles =
      "flex items-start gap-3 p-4 rounded-lg border shadow-lg max-w-sm w-full animate-in slide-in-from-right-full duration-300";

    switch (toast.type) {
      case "success":
        return cn(
          baseStyles,
          "bg-green-50 border-green-200 text-green-900 dark:bg-green-950 dark:border-green-800 dark:text-green-100"
        );
      case "warning":
        return cn(
          baseStyles,
          "bg-yellow-50 border-yellow-200 text-yellow-900 dark:bg-yellow-950 dark:border-yellow-800 dark:text-yellow-100"
        );
      case "error":
        return cn(
          baseStyles,
          "bg-red-50 border-red-200 text-red-900 dark:bg-red-950 dark:border-red-800 dark:text-red-100"
        );
      default:
        return cn(
          baseStyles,
          "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-100"
        );
    }
  };

  return (
    <div className={getStyles()}>
      <div className="shrink-0 mt-0.5 text-lg">{getIcon()}</div>

      <div className="flex-1 min-w-0 space-y-1">
        <h4 className="font-semibold text-sm leading-tight">{toast.title}</h4>
        <p className="text-sm opacity-90 leading-relaxed">{toast.message}</p>

        {toast.action && (
          <div className="pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toast.action.onClick}
              className="text-xs h-7"
            >
              {toast.action.label}
            </Button>
          </div>
        )}

        <p className="text-xs opacity-70 pt-1">
          {toast.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => onClose(toast.id)}
        className="shrink-0 h-6 w-6 p-0 opacity-70 hover:opacity-100"
      >
        <X className="w-3 h-3" />
      </Button>
    </div>
  );
}

// Хук для мониторинга крипторынка и генерации уведомлений
interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
}

export function useCryptoAlerts(cryptoData: CryptoData[]) {
  const { addNotification, addToast } = useNotifications();
  const previousDataRef = useRef<CryptoData[]>([]);
  const rulesRef = useRef({
    priceThresholds: {
      bitcoin: { above: 95000, below: 40000 },
      ethereum: { above: 5000, below: 2000 },
      solana: { above: 200, below: 80 },
      cardano: { above: 1, below: 0.4 },
    },
    changeThresholds: {
      bitcoin: { increase: 5, decrease: -3 },
      ethereum: { increase: 8, decrease: -4 },
      solana: { increase: 15, decrease: -8 },
      cardano: { increase: 10, decrease: -5 },
    },
  });

  useEffect(() => {
    if (!cryptoData.length || cryptoData[0].price === 0) {
      previousDataRef.current = cryptoData;
      return;
    }

    cryptoData.forEach((currentCrypto, index) => {
      const previousCrypto = previousDataRef.current[index];
      if (!previousCrypto || currentCrypto.price === 0) return;

      const rules = rulesRef.current;
      const cryptoId = currentCrypto.id;
      const currentPrice = currentCrypto.price;
      const previousPrice = previousCrypto.price;
      const priceChange =
        ((currentPrice - previousPrice) / previousPrice) * 100;

      // Проверка порогов цены
      const priceRules =
        rules.priceThresholds[cryptoId as keyof typeof rules.priceThresholds];
      if (priceRules) {
        const now = Date.now();
        const cooldown = 300000; // 5 минут

        // Toast уведомление о превышении верхнего порога
        if (priceRules.above && currentPrice >= priceRules.above) {
          addToast({
            title: `🎯 ${currentCrypto.symbol} Price Alert!`,
            message: `${
              currentCrypto.name
            } reached $${currentPrice.toLocaleString()} - Above $${priceRules.above.toLocaleString()}`,
            type: "success",
            duration: 8000,
            priority: "high",
            action: {
              label: "View Chart",
              onClick: () => console.log(`Navigate to ${cryptoId} chart`),
            },
          });

          // Также добавляем в центр уведомлений
          addNotification({
            title: `${currentCrypto.symbol} Price Target Reached`,
            message: `Price reached $${currentPrice.toLocaleString()} (target: $${priceRules.above.toLocaleString()})`,
            type: "success",
            priority: "high",
          });
        }

        // Toast уведомление о падении ниже порога
        if (priceRules.below && currentPrice <= priceRules.below) {
          addToast({
            title: `⚠️ ${currentCrypto.symbol} Price Drop!`,
            message: `${
              currentCrypto.name
            } dropped to $${currentPrice.toLocaleString()} - Below $${priceRules.below.toLocaleString()}`,
            type: "warning",
            duration: 8000,
            priority: "high",
          });

          addNotification({
            title: `${currentCrypto.symbol} Price Warning`,
            message: `Price dropped to $${currentPrice.toLocaleString()} (below $${priceRules.below.toLocaleString()})`,
            type: "warning",
            priority: "high",
          });
        }
      }

      // Проверка значительных изменений цены
      const changeRules =
        rules.changeThresholds[cryptoId as keyof typeof rules.changeThresholds];
      if (changeRules) {
        // Значительный рост
        if (changeRules.increase && priceChange >= changeRules.increase) {
          addToast({
            title: `📈 ${currentCrypto.symbol} Surging!`,
            message: `${currentCrypto.name} up ${priceChange.toFixed(
              2
            )}% to $${currentPrice.toLocaleString()}`,
            type: "success",
            duration: 6000,
            priority: "medium",
          });
        }

        // Значительное падение
        if (changeRules.decrease && priceChange <= changeRules.decrease) {
          addToast({
            title: `📉 ${currentCrypto.symbol} Dropping!`,
            message: `${currentCrypto.name} down ${Math.abs(
              priceChange
            ).toFixed(2)}% to $${currentPrice.toLocaleString()}`,
            type: "error",
            duration: 6000,
            priority: "medium",
          });
        }
      }

      // Уведомления о волатильности
      if (Math.abs(priceChange) > 2 && Math.abs(priceChange) < 5) {
        addToast({
          title: `⚡ ${currentCrypto.symbol} Moving`,
          message: `${currentCrypto.name} ${
            priceChange > 0 ? "up" : "down"
          } ${Math.abs(priceChange).toFixed(1)}% in last update`,
          type: "info",
          duration: 4000,
          priority: "low",
        });
      }
    });

    previousDataRef.current = cryptoData;
  }, [cryptoData, addNotification, addToast]);
}

// Основной компонент центра уведомлений
interface NotificationCenterProps {
  maxNotifications?: number;
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
}

export function NotificationCenter({
  maxNotifications = 50,
  position = "top-right",
}: NotificationCenterProps) {
  const {
    notifications,
    removeNotification,
    markAsRead,
    markAllAsRead,
    clearAll,
  } = useNotifications();

  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Закрытие при клике вне области
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  // Закрытие при нажатии Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen]);

  const getUnreadCount = useCallback(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  const getTypeStyles = useCallback((type: string, priority: string) => {
    const baseStyles =
      "p-3 rounded-lg border transition-all duration-200 hover:shadow-md";

    const typeStyles = {
      success:
        "bg-green-50/80 dark:bg-green-950/20 border-green-200 dark:border-green-800",
      warning:
        "bg-yellow-50/80 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800",
      error:
        "bg-red-50/80 dark:bg-red-950/20 border-red-200 dark:border-red-800",
      info: "bg-blue-50/80 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800",
    };

    const priorityStyles = {
      high: "ring-2 ring-red-500/20",
      medium: "ring-1 ring-yellow-500/20",
      low: "",
    };

    return cn(
      baseStyles,
      typeStyles[type as keyof typeof typeStyles],
      priorityStyles[priority as keyof typeof priorityStyles]
    );
  }, []);

  const getTypeIcon = useCallback((type: string) => {
    const icons = {
      success: "🟢",
      warning: "🟡",
      error: "🔴",
      info: "🔵",
    };
    return icons[type as keyof typeof icons];
  }, []);

  const getPositionStyles = useCallback(() => {
    const positions = {
      "top-right": "top-0 right-0",
      "top-left": "top-0 left-0",
      "bottom-right": "bottom-0 right-0",
      "bottom-left": "bottom-0 left-0",
    };
    return positions[position];
  }, [position]);

  // Сортируем уведомления: непрочитанные и важные сначала
  const sortedNotifications = [...notifications].sort((a, b) => {
    if (a.read !== b.read) return a.read ? 1 : -1;
    if (a.priority !== b.priority) {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return b.timestamp.getTime() - a.timestamp.getTime();
  });

  if (!isMounted) {
    return (
      <Button variant="ghost" size="icon" className="relative">
        <Bell className="w-5 h-5" />
      </Button>
    );
  }

  return (
    <div className="relative">
      {/* Кнопка уведомлений */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative transition-all duration-200",
          isOpen && "bg-accent text-accent-foreground"
        )}
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5" />
        {getUnreadCount() > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-1 -right-1 h-5 min-w-5 px-1 text-xs animate-pulse"
          >
            {getUnreadCount() > 99 ? "99+" : getUnreadCount()}
          </Badge>
        )}
      </Button>

      {/* Панель уведомлений */}
      {isOpen && (
        <>
          {/* Overlay для всех устройств */}
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Панель уведомлений */}
          <div
            ref={panelRef}
            className={cn(
              "fixed sm:absolute mt-2 w-[95vw] sm:w-96 max-w-sm bg-background border border-border rounded-lg shadow-xl z-50 max-h-[80vh] overflow-hidden animate-in fade-in-0 zoom-in-95",
              getPositionStyles()
            )}
          >
            {/* Заголовок с кнопкой закрытия */}
            <div className="flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur-sm sticky top-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground">Notifications</h3>
                {getUnreadCount() > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {getUnreadCount()} unread
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 p-0"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </Button>
                {getUnreadCount() > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={markAllAsRead}
                    className="h-8 w-8 p-0"
                    title="Mark all as read"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </Button>
                )}
                {notifications.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAll}
                    className="h-8 w-8 p-0 text-destructive"
                    title="Clear all"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Список уведомлений */}
            <div className="overflow-y-auto max-h-96">
              {sortedNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <Bell className="w-12 h-12 text-muted-foreground/50 mb-4" />
                  <p className="text-sm text-muted-foreground">
                    No notifications
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    New alerts will appear here
                  </p>
                </div>
              ) : (
                <div className="p-2 space-y-2">
                  {sortedNotifications.map((notification, index) => (
                    <div
                      key={notification.id}
                      className={cn(
                        getTypeStyles(notification.type, notification.priority),
                        "animate-in fade-in-0 slide-in-from-right-2"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className="shrink-0 mt-0.5 text-sm">
                          {getTypeIcon(notification.type)}
                        </div>

                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <p
                              className={cn(
                                "font-semibold text-sm leading-tight",
                                !notification.read && "text-foreground"
                              )}
                            >
                              {notification.title}
                            </p>
                            {notification.priority === "high" && (
                              <Badge
                                variant="destructive"
                                className="text-xs px-1 py-0"
                              >
                                !
                              </Badge>
                            )}
                          </div>

                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {notification.message}
                          </p>

                          <div className="flex items-center justify-between pt-1">
                            <p className="text-xs text-muted-foreground">
                              {notification.timestamp.toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>

                            <div className="flex items-center gap-1">
                              {!notification.read && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => markAsRead(notification.id)}
                                  className="h-6 px-2 text-xs"
                                >
                                  Mark read
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  removeNotification(notification.id)
                                }
                                className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Футер */}
            {notifications.length > 0 && (
              <div className="p-3 border-t border-border bg-muted/50">
                <div className="flex justify-between items-center text-xs text-muted-foreground">
                  <span>{notifications.length} total notifications</span>
                  <Button
                    variant="link"
                    size="sm"
                    className="h-auto p-0 text-xs"
                  >
                    Settings
                  </Button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// Простая версия центра уведомлений без контекста для использования вне провайдера
export function SimpleNotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setIsOpen(!isOpen)}
      className="relative"
      aria-label="Notifications"
    >
      <Bell className="w-5 h-5" />
      <Badge
        variant="destructive"
        className="absolute -top-1 -right-1 h-5 min-w-5 px-1 text-xs"
      >
        0
      </Badge>
    </Button>
  );
}
