import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser, isAdminRole } from '@/lib/server/auth';
import { appendAuditLog, getStore, updateStore } from '@/lib/server/store';

export async function GET() {
  const store = getStore();
  const featured = store.events.find((e) => e.isFeatured) || store.events[0];
  return NextResponse.json({
    success: true,
    featuredEvent: featured,
    events: store.events,
    categories: store.categories.filter((c) => c.isPublished).sort((a, b) => a.displayOrder - b.displayOrder),
    schedules: store.schedules.sort((a, b) => a.displayOrder - b.displayOrder),
    announcements: store.announcements.filter((a) => a.status === 'PUBLISHED'),
    gallery: store.gallery.filter((g) => g.isPublished).sort((a, b) => a.displayOrder - b.displayOrder),
  });
}

export async function PATCH(req: NextRequest) {
  const user = await getSessionUser();
  if (!user || !isAdminRole(user.role)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { eventId, eventDate, venueName, venueAddress, status, announcementBarText, eventStartTime, eventEndTime } = body;

    let updatedEvent = null;
    updateStore((data) => {
      const target = data.events.find((e) => e.id === eventId) || data.events.find((e) => e.isFeatured);
      if (!target) return;
      if (eventDate !== undefined) target.eventDate = eventDate || null;
      if (venueName !== undefined) target.venueName = venueName || null;
      if (venueAddress !== undefined) target.venueAddress = venueAddress || null;
      if (status !== undefined) target.status = status;
      if (announcementBarText !== undefined) target.announcementBarText = announcementBarText;
      if (eventStartTime !== undefined) target.eventStartTime = eventStartTime || null;
      if (eventEndTime !== undefined) target.eventEndTime = eventEndTime || null;
      target.updatedAt = new Date().toISOString();
      updatedEvent = target;

      appendAuditLog(data, {
        actorId: user.userId,
        actorRole: user.role,
        action: 'UPDATE_EVENT',
        entityType: 'EVENT',
        entityId: target.id,
        details: { eventDate, venueName, status },
      });
    });

    if (!updatedEvent) {
      return NextResponse.json({ success: false, error: 'Event not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, event: updatedEvent });
  } catch (err) {
    console.error('[events PATCH] error:', err);
    return NextResponse.json({ success: false, error: 'Failed to update event' }, { status: 500 });
  }
}
