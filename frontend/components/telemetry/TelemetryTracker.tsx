'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function TelemetryTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

    // Extract entity type from path
    let entityType = 'home';
    if (pathname.startsWith('/destinations')) entityType = 'destinations';
    if (pathname.startsWith('/stories')) entityType = 'story';
    if (pathname.startsWith('/videos')) entityType = 'videos';
    if (pathname.startsWith('/search')) entityType = 'search';

    // Retrieve or create persistent session ID in localStorage
    let sessionId = '';
    try {
      sessionId = localStorage.getItem('albatross_session_id') || '';
      if (!sessionId) {
        sessionId = 'sess_' + Math.random().toString(36).substring(2, 15);
        localStorage.setItem('albatross_session_id', sessionId);
      }
    } catch {
      sessionId = 'sess_temp';
    }

    fetch(`${API_URL}/telemetry/view`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        url: window.location.href,
        path: pathname,
        page_title: document.title || 'ALBATROSS Journal',
        entity_type: entityType,
        session_id: sessionId,
        referrer: document.referrer || null,
      }),
    }).catch(() => {
      // Fail silently for background telemetry
    });
  }, [pathname]);

  return null;
}
