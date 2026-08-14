import { CivicIssue } from '../types';

export const INITIAL_ISSUES: CivicIssue[] = [
  {
    id: 'CC-10482',
    title: 'Large pothole near Main Road',
    category: 'Road & Infrastructure',
    description: 'A significant pothole has formed in the right lane of Main Road, causing vehicles to swerve. It appears to be roughly 2 feet wide and several inches deep, posing a hazard to tires and suspension.',
    status: 'In Progress',
    severity: 'High',
    reportedDate: 'Aug 14, 2023',
    reportedTime: '10:00 AM',
    reportedBy: {
      name: 'Keerthana M',
      initials: 'KM',
    },
    location: {
      address: '1400 Block, Main Road, Northbound Lane',
      secondaryAddress: 'Near Junction 4',
      city: 'Metropolis',
      state: 'NY',
      zip: '10001',
      lat: 16.5449,
      lng: 81.5212,
      coordinatesText: '16.5449° N, 81.5212° E',
    },
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQnltlN44P7DgkVf95z_j4U8O4lTOhdeTqDrdlqYYvuCx5VFH-7Z-fi6QP_VlmrigdwcUtL8pc3Ca-0Y-qm1yQUsuPLqNVn7ShNRfE-3xvtO3bgXWCVKzeqNCjY6c9HzD3Rw22a8mv0NyGnoLK7CDRtVIFpFV82ZTgh5diMxlvW54uP5FjvkrF0Ri71eLsCOvzCee_gaJpyPEK0H21Kv_p4CTpfzZoX2z_ssRxU7G_1d0xq1DH1hpGig',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBPSONqLlXFk4PzYkLa-cNZIFdyAGvZ0k6rrBSjn4H2KzKaY61J8coOGz3OrTJxlr1cNaqHpOktczlHMkWzJo8ehppA9Erc91mV-PdaiNhWkimjuFCOANPFxcUlp2oezzVfTVAF3fzxwjXCSDWl2E-j5pdz5FEhCn44brEt7N1YA5tw7MZw_N1rzhUFRAwW9QnAIq8UHyX_E6Ix38Jfgo86HRaoeYy1LJWZmmqLopYRL9CvAlFxEBXnoQ',
      'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584463699039-4d6423985160?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80'
    ],
    affectedCount: 27,
    hasVotedAffected: false,
    isSubscribed: false,
    assignedDepartment: 'Dept of Public Works - Road Maintenance Division',
    assignedWorker: 'Road Crew #4 (Led by Mark Higgins)',
    eta: 'Expected completion by EOD',
    timeline: [
      {
        id: 't-1',
        status: 'In Progress',
        title: 'Work Started (In Progress)',
        timestamp: 'Aug 15, 08:30 AM',
        notes: 'Crew dispatched with cold patch materials. Expected completion by EOD.',
        isCurrent: true
      },
      {
        id: 't-2',
        status: 'Assigned',
        title: 'Assigned to Dept of Public Works',
        timestamp: 'Aug 14, 12:15 PM',
        notes: 'Assigned to Road Maintenance Crew 4.',
        isCurrent: false
      },
      {
        id: 't-3',
        status: 'Verified',
        title: 'Verified by City Staff',
        timestamp: 'Aug 14, 10:42 AM',
        notes: 'Field inspector confirmed depth exceeds safety threshold (3.2 inches).',
        isCurrent: false
      },
      {
        id: 't-4',
        status: 'Under Review',
        title: 'Issue Reported',
        timestamp: 'Aug 14, 10:00 AM',
        notes: 'Submitted via CivicConnect Web App.',
        isCurrent: false
      }
    ]
  },
  {
    id: 'CC-1042',
    title: 'Streetlight not working',
    category: 'Street Lighting',
    description: 'Complete darkness at the corner of 4th and Market. Dangerous for pedestrians and evening commuters.',
    status: 'Assigned',
    severity: 'Medium',
    reportedDate: 'Aug 14, 2023',
    reportedTime: '08:00 AM',
    reportedBy: {
      name: 'Marcus Reynolds',
      initials: 'MR',
    },
    location: {
      address: 'Corner of 4th & Market St',
      city: 'Metropolis',
      state: 'NY',
      zip: '10002',
      lat: 40.7128,
      lng: -74.006,
      coordinatesText: '40.7128° N, 74.0060° W',
    },
    images: [
      'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80'
    ],
    affectedCount: 14,
    hasVotedAffected: false,
    isSubscribed: false,
    assignedDepartment: 'Bureau of Electrical & Lighting',
    assignedWorker: 'Technician Sarah Chen',
    eta: 'Tomorrow, 2:00 PM',
    timeline: [
      {
        id: 't-101',
        status: 'Assigned',
        title: 'Assigned to Electrical Dept',
        timestamp: 'Today, 10:42 AM',
        notes: 'Work order #E-892 generated for ballast replacement.',
        isCurrent: true
      },
      {
        id: 't-102',
        status: 'Under Review',
        title: 'Issue Reported',
        timestamp: 'Today, 08:00 AM',
        notes: 'Reported by local resident.',
        isCurrent: false
      }
    ]
  },
  {
    id: 'CC-10488',
    title: 'Open Manhole Cover',
    category: 'Road & Infrastructure',
    description: 'Heavy cast-iron manhole cover displaced after storm water surge at intersection 4th & Main. Extreme hazard for cyclists and vehicles.',
    status: 'Under Review',
    severity: 'Critical',
    reportedDate: 'Today',
    reportedTime: '2 hours ago',
    reportedBy: {
      name: 'Andrea Lee',
      initials: 'AL',
    },
    location: {
      address: 'Intersection 4th & Main',
      city: 'Metropolis',
      state: 'NY',
      zip: '10001',
      lat: 40.7135,
      lng: -74.0055,
      coordinatesText: '40.7135° N, 74.0055° W',
    },
    images: [
      'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80'
    ],
    affectedCount: 42,
    hasVotedAffected: true,
    isSubscribed: true,
    assignedDepartment: 'Emergency Public Works Dispatch',
    timeline: [
      {
        id: 't-201',
        status: 'Under Review',
        title: 'Critical Alert Triggered',
        timestamp: '2 hours ago',
        notes: 'Emergency barricade requested. High priority response team alerted.',
        isCurrent: true
      }
    ]
  },
  {
    id: 'CC-10489',
    title: 'Major Water Leakage',
    category: 'Water & Utilities',
    description: 'High pressure water line fracture bubbling through pavement on 1200 Block, West Ave. Low water pressure reported in neighboring apartments.',
    status: 'Assigned',
    severity: 'Critical',
    reportedDate: 'Today',
    reportedTime: '5 hours ago',
    reportedBy: {
      name: 'David Vance',
      initials: 'DV',
    },
    location: {
      address: '1200 Block, West Ave',
      city: 'Metropolis',
      state: 'NY',
      zip: '10003',
      lat: 40.7142,
      lng: -74.008,
      coordinatesText: '40.7142° N, 74.0080° W',
    },
    images: [
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80'
    ],
    affectedCount: 68,
    hasVotedAffected: false,
    isSubscribed: true,
    assignedDepartment: 'Metropolis Water & Sewer Authority',
    assignedWorker: 'Water Emergency Crew #2',
    timeline: [
      {
        id: 't-301',
        status: 'Assigned',
        title: 'Emergency Crew Dispatched',
        timestamp: '5 hours ago',
        notes: 'Valve isolation team on route to halt flooding.',
        isCurrent: true
      }
    ]
  },
  {
    id: 'CC-10475',
    title: 'Traffic Light Malfunction',
    category: 'Traffic & Signals',
    description: 'Traffic light flashing uncoordinated red on North Blvd & 8th St, causing heavy backup during morning rush.',
    status: 'In Progress',
    severity: 'High',
    reportedDate: 'Yesterday',
    reportedTime: '2:15 PM',
    reportedBy: {
      name: 'Sarah Connor',
      initials: 'SC',
    },
    location: {
      address: 'North Blvd & 8th St',
      city: 'Metropolis',
      state: 'NY',
      zip: '10004',
      lat: 40.715,
      lng: -74.004,
      coordinatesText: '40.7150° N, 74.0040° W',
    },
    images: [
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80'
    ],
    affectedCount: 19,
    hasVotedAffected: false,
    isSubscribed: false,
    assignedDepartment: 'Traffic Operations & Signal Management',
    timeline: [
      {
        id: 't-401',
        status: 'In Progress',
        title: 'Signal Controller Diagnostics',
        timestamp: 'Yesterday, 2:15 PM',
        notes: 'Technician on-site recalibrating relay boards.',
        isCurrent: true
      }
    ]
  },
  {
    id: 'CC-10450',
    title: 'Illegal Dumping / Overflowing Garbage',
    category: 'Sanitation & Waste',
    description: 'Bulk construction and household waste dumped near public park alleyway. Blocked pedestrian pathway.',
    status: 'Resolved',
    severity: 'Medium',
    reportedDate: 'Oct 24, 2023',
    reportedTime: '09:30 AM',
    reportedBy: {
      name: 'Keerthana M',
      initials: 'KM',
    },
    location: {
      address: 'Elm St Public Park Alley',
      city: 'Metropolis',
      state: 'NY',
      zip: '10001',
      lat: 40.716,
      lng: -74.009,
      coordinatesText: '40.7160° N, 74.0090° W',
    },
    images: [
      'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80'
    ],
    affectedCount: 11,
    hasVotedAffected: false,
    isSubscribed: false,
    assignedDepartment: 'Sanitation & Waste Management',
    assignedWorker: 'Sanitation Unit 12',
    timeline: [
      {
        id: 't-501',
        status: 'Resolved',
        title: 'Waste Removed and Area Sanitized',
        timestamp: 'Oct 24, 04:45 PM',
        notes: 'Area cleared by heavy loader. Photo verification logged in municipal database.',
        isCurrent: true
      },
      {
        id: 't-502',
        status: 'In Progress',
        title: 'Sanitation Truck En Route',
        timestamp: 'Oct 24, 11:20 AM',
        notes: 'Dispatch scheduled for afternoon cycle.',
        isCurrent: false
      },
      {
        id: 't-503',
        status: 'Under Review',
        title: 'Complaint Logged',
        timestamp: 'Oct 24, 09:30 AM',
        notes: 'Complaint verified and priority assigned.',
        isCurrent: false
      }
    ]
  }
];

export const PRESET_EVIDENCE_PHOTOS = [
  {
    title: 'Road Pothole (Main Road)',
    category: 'Road & Infrastructure' as const,
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQnltlN44P7DgkVf95z_j4U8O4lTOhdeTqDrdlqYYvuCx5VFH-7Z-fi6QP_VlmrigdwcUtL8pc3Ca-0Y-qm1yQUsuPLqNVn7ShNRfE-3xvtO3bgXWCVKzeqNCjY6c9HzD3Rw22a8mv0NyGnoLK7CDRtVIFpFV82ZTgh5diMxlvW54uP5FjvkrF0Ri71eLsCOvzCee_gaJpyPEK0H21Kv_p4CTpfzZoX2z_ssRxU7G_1d0xq1DH1hpGig',
    detectedTitle: 'Large pothole on main road',
    detectedDescription: 'Deep pothole in the right lane, approximately 2 feet wide. Needs immediate attention as it\'s causing vehicles to swerve.',
    detectedSeverity: 'High' as const,
    aiTag: 'Road pothole'
  },
  {
    title: 'Broken Streetlight',
    category: 'Street Lighting' as const,
    url: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=800&q=80',
    detectedTitle: 'Streetlight out on residential street',
    detectedDescription: 'Light fixture bulb broken and wiring exposed. Creates dark unsafe walking area after sunset.',
    detectedSeverity: 'Medium' as const,
    aiTag: 'Streetlight bulb failure'
  },
  {
    title: 'Water Pipe Leakage',
    category: 'Water & Utilities' as const,
    url: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80',
    detectedTitle: 'Underground pipe rupture flooding sidewalk',
    detectedDescription: 'Severe water leak flooding the pedestrian walkway and causing soil erosion near property foundation.',
    detectedSeverity: 'Critical' as const,
    aiTag: 'Pressurized water leak'
  },
  {
    title: 'Overflowing Waste Bin',
    category: 'Sanitation & Waste' as const,
    url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
    detectedTitle: 'Overflowing community dumpster',
    detectedDescription: 'Dumpster overflowing onto sidewalk for 4 days, causing foul odors and blocking pedestrian passage.',
    detectedSeverity: 'Medium' as const,
    aiTag: 'Solid waste accumulation'
  }
];
