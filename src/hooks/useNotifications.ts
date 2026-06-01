'use client';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { setNotifications, selectUnreadCount } from '@/redux/features/notifications';
import type { Notification } from '@/types';

export function useNotifications() {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector(state => state.notifications.items);
  const unreadCount = useAppSelector(selectUnreadCount);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/notifications')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch notifications');
        return res.json();
      })
      .then((data: Notification[]) => {
        dispatch(setNotifications(data));
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [dispatch]);

  return {
    loading,
    error,
    notifications,
    unreadCount,
  };
}