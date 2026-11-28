/* eslint-disable */
const CLIENT_ID = '763649715398-0rugcdl4edjk3bdi1bhsova5j7rtq3ev.apps.googleusercontent.com';
 // eslint-disable-next-line
const API_KEY = 'AIzaSyAlpOFi7TMf1KtJ7hlGOKWz_wHZesA4LD0' ;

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