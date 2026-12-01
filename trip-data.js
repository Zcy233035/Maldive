// Facts about the trip. The page reads everything from here.
// A figure left as null is not shown in the numbers grid; a draft bar at the
// bottom of the page lists what is still missing. Fill these in with the real
// figures only.
window.TRIP = {
  lead: 'Chenyu Zhu',
  island: 'Rasdhoo',
  atoll: 'Alif Alif Atoll',
  dates: 'May 2025',
  host: 'OCIVA and its local host team',

  stats: [
    { value: 6,    unit: 'days',  label: 'living and working on the island' },
    { value: 10,   unit: '',      label: 'volunteers on the team',            field: 'team size' },
    { value: 30,   unit: 'hours', label: 'of volunteer service each',         field: 'volunteer hours' },
    { value: 200,  unit: 'm',     label: 'of shoreline cleaned',              field: 'shoreline length' }
  ]
  // Teaching sessions, children taught and waste weight were not recorded on
  // the trip, so they are deliberately not shown.
};
