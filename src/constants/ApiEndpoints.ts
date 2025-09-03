export const ApiEndpoints = {
  TEAM: {
    BY_USER: `/api/team/by-user`,
    CREATE: '/api/team/create',
    DELETE: '/api/team/delete',
    DETAILS: '/api/team/details',
    JOIN: '/api/team/join',
    LEAVE: '/api/team/leave',
    REMOVE: '/api/team/remove',
    TRANSFER_LEADER: '/api/team/transfer-leader'
  },
  EVENTS: {
    REGISTER: '/api/events/register',
    REGISTRATION_STATUS: (eventId: string) => `/api/events/${eventId}/registrations`,
    TEAM_STATUS: (eventId: string) => `/api/events/${eventId}/teams/status`
  }
};
