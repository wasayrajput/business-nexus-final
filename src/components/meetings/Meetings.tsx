import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Calendar } from 'lucide-react';

export const Meetings: React.FC = () => {
  // 1. Shuru mein state ko khali rakhein []
  const [myMeetings, setMyMeetings] = useState<any[]>([]);

  // 2. LocalStorage se data load karne ka logic
  useEffect(() => {
    const saved = localStorage.getItem('user_meetings');
    if (saved) {
      setMyMeetings(JSON.parse(saved));
    }
  }, []);

  const handleDateClick = (arg: any) => {
    const title = prompt("Meeting ka Title:");
    if (title) {
      const newMeeting = { title, start: arg.dateStr, backgroundColor: '#10b981' };
      const updated = [...myMeetings, newMeeting];
      setMyMeetings(updated);
      
      // Data save karein
      localStorage.setItem('user_meetings', JSON.stringify(updated));
    }
  };

  const handleEventClick = (info: any) => {
    // Delete karne ka option
    if (window.confirm(`Kya aap "${info.event.title}" ko delete karna chahte hain?`)) {
      const updated = myMeetings.filter(m => m.title !== info.event.title || m.start !== info.event.startStr);
      setMyMeetings(updated);
      localStorage.setItem('user_meetings', JSON.stringify(updated));
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 animate-fade-in" style={{ minHeight: '85vh' }}>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Meeting Scheduler</h1>
          <p className="text-gray-500 mt-1 flex items-center gap-2">
            <Calendar size={16} className="text-primary-600" />
            Click on a date to block your availability or schedule a pitch.
          </p>
        </div>
        <div className="bg-primary-50 px-4 py-2 rounded-lg border border-primary-100">
          <span className="text-sm font-semibold text-primary-700">Week 1 Milestone Active</span>
        </div>
      </div>
      
      <div className="calendar-container bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,dayGridWeek'
          }}
          buttonText={{
            today: 'Today',
            month: 'Month',
            week: 'Week'
          }}
          events={myMeetings}
          dateClick={handleDateClick}
          eventClick={handleEventClick}
          height="70vh"
          eventClassNames="cursor-pointer hover:opacity-80 transition-opacity rounded-md border-none p-1 shadow-sm"
          dayMaxEvents={true}
        />
      </div>
    </div>
  );
};