/* eslint-disable */
const CLIENT_ID = process.env.VUE_APP_GOOGLE_CLIENT_ID;
 // eslint-disable-next-line
const API_KEY = process.env.VUE_APP_GOOGLE_API_KEY;

var client;
var access_token;

function initClient() {
  client = google.accounts.oauth2.initTokenClient({
    client_id: CLIENT_ID,
    scope: 'https://www.googleapis.com/auth/calendar.readonly \
            https://www.googleapis.com/auth/contacts.readonly',
    callback: (tokenResponse) => {
      access_token = tokenResponse.access_token;
    },
  });
}
function getToken() {
  client.requestAccessToken();
}
function revokeToken() {
  google.accounts.oauth2.revoke(access_token, () => {console.log('access token revoked')});
}
function loadCalendar() {
  var xhr = new XMLHttpRequest();
  xhr.open('GET', 'https://www.googleapis.com/calendar/v3/calendars/primary/events');
  xhr.setRequestHeader('Authorization', 'Bearer ' + access_token);
  xhr.send();
}