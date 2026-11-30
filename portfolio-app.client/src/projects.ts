export const clientSideAiUrl = 'https://lyudmilpetrov.github.io/client-side-free-ai/'

const linkedInProfile = 'https://www.linkedin.com/in/lyudmil-petrov'
const linkedInProfileId = 'ACoAAAQJFtoBPRwedjKu-yD8ncmlRtrGWKPT37o'

export const projects = [
  {
    title: 'Client-Side Free AI',
    description: 'Runs large language models in a browser or on a mobile device for free. After the models are loaded, it works offline.',
    links: [{ label: 'Open the demo', url: clientSideAiUrl }],
  },
  {
    title: 'Pathway Health Wearable Data',
    description: 'A React and .NET system that brings wearable data together across clinics and visualizes activity and health metrics.',
    links: [
      { label: 'Watch demo 1', url: 'https://www.youtube.com/watch?v=RYF_qbNKSB0' },
      { label: 'Watch demo 2', url: 'https://www.youtube.com/watch?v=zBCxmTimCj4' },
    ],
  },
  {
    title: 'BioTrack™',
    description: 'Combines historical and ongoing Fitbit data to show long-term activity and health trends. Built with React, .NET, and Azure.',
    links: [{
      label: 'View on LinkedIn',
      url: `${linkedInProfile}/overlay/1717646952510/single-media-viewer/?profileId=${linkedInProfileId}`,
    }],
  },
  {
    title: 'Mountain View Building Inspections',
    description: 'A phone and desktop app for city inspectors to track construction stages, report progress, and link projects to city addresses.',
    links: [{ label: 'Inspector portal', url: 'https://cmv-mvps.mountainview.gov/login' }],
  },
  {
    title: 'Browser Face Recognition',
    description: 'A React and TensorFlow demo that runs face recognition locally in the browser.',
    links: [{ label: 'Open the demo', url: 'https://lyudmilpetrov.github.io/face-recognition-app/' }],
  },
  {
    title: 'GeoData Integrator',
    description: 'Collects addresses and coordinates from APIs and SQL, geocodes them with OpenStreetMap data, and indexes them in Elasticsearch.',
    links: [{
      label: 'View on LinkedIn',
      url: `${linkedInProfile}/overlay/1705636988928/single-media-viewer/?profileId=${linkedInProfileId}`,
    }],
  },
  {
    title: 'Cyrillic to Glagolitic',
    description: 'Converts Cyrillic characters to Glagolitic script for exploring historical texts.',
    links: [{ label: 'Open the converter', url: 'https://lyudmilpetrov.github.io/cyrilic-to-glagolic-app/' }],
  },
  {
    title: 'ePermitsMV',
    description: 'Online permitting for the City of Mountain View, California.',
    links: [{ label: 'View the site', url: 'https://epermits.mountainview.gov/' }],
  },
  {
    title: 'Sella Health',
    description: 'Sella Health’s web application.',
    links: [{ label: 'View the app', url: 'https://app.sellahealth.com/' }],
  },
]
