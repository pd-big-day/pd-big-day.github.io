/**
 * ============================================================================
 *  DARSHINI & PARTH | E-WEDDING INVITATION CONFIGURATION (V2)
 * ============================================================================
 */
window.DEFAULT_INVITATION_DATA = {
  mantra: "|| Shree Ganeshaya Namah ||",
  prelude: "Together with our families",
  dateRangeShort: "Feb 7–16, 2027",
  dateRangeLong: "7 – 16 February 2027 • Gujarat, India",
  locationSummary: "Choila & Bayad, Gujarat",
  bride: {
    firstName: "Darshini",
    fullName: "Darshini",
    relationLabel: "Beloved Daughter of",
    parents: "Kalpeshkumar Patel & Neha Patel",
    grandparents: "Granddaughter of Parsotamdas Patel & Shantaben Patel",
    hometown: "Choila, Gujarat, India"
  },
  groom: {
    firstName: "Parth",
    fullName: "Parth",
    relationLabel: "Beloved Son of",
    parents: "Ashokkumar Patel & Sangita Patel",
    grandparents: "Grandson of Shankarlal Patel & Shantaben Patel",
    hometown: "Zanda, Kapadvanj, Gujarat"
  },
  inviteLine: "joyfully invite you to celebrate the auspicious beginning of our forever",
  couplePhoto: "assets/couple-portrait.jpg",
  coupleCaption: "Two hearts, one sacred promise, blessed by our families",
  weddingDateISO: "2027-02-07T11:00:00+05:30",
  closingLine: "Your presence and blessings mean the world to us",
  rsvp: {
    enabled: true,
    cardLabel: "Darshini Side",
    whatsappNumber: "", // Optional: country code + digits, no +
    webhookUrl: "https://script.google.com/macros/s/AKfycbxTNXv-LIH5F8P0XWduaLTmvEX6SLCJtRJFCdnDYIMDQ74eTO8UAP4jHCR3ugON7Jw-MA/exec",
    deadline: "Kindly RSVP by January 15, 2027",
    note: "Please let us know which celebrations you will grace with your presence.",
    options: [
      "All Celebrations (Feb 7 to Feb 16)",
      "Feb 7 (Engagement, Sharnai Party Plot)",
      "Feb 9 (Ganesh, Grah Shanti & Carnival)",
      "Feb 10 (Mameru, Haldi & Garba)",
      "Feb 11 (Wedding, Hotel Vrundavan)",
      "Feb 16 (Reception, Hotel Vrundavan)",
      "Sending Blessings from Afar"
    ]
  },
  venues: [
    {
      id: "sharnai",
      badge: "Feb 7, 2027",
      name: "Sharnai Party Plot, Bayad",
      address: "Bayad / Varena Road, Bayad, Gujarat 383325, India",
      eventsSummary: "Engagement Ceremony (11:00 AM)",
      mapQuery: "Sharnai Party Plot, Bayad Varena Road, Bayad, Gujarat 383325, India",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sharnai+Party+Plot+Bayad+Varena+Road+Bayad+Gujarat+383325",
      appleMapsUrl: "https://maps.apple.com/?q=Sharnai+Party+Plot+Bayad+Varena+Road+Bayad+Gujarat+383325",
      parkingNote: "Open lawn parking available at Sharnai Party Plot."
    },
    {
      id: "choila",
      badge: "Feb 9 & Feb 10, 2027",
      name: "Family Residence, Choila",
      address: "Choila, Gujarat, India",
      eventsSummary: "Ganesh Sthapana, Grah Shanti, Carnival Night, Mameru, Haldi & Garba",
      mapQuery: "Choila, Gujarat, India",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Choila+Gujarat+India",
      appleMapsUrl: "https://maps.apple.com/?q=Choila+Gujarat+India",
      parkingNote: "Warm traditional hospitality awaits at our home in Choila."
    },
    {
      id: "vrundavan",
      badge: "Feb 11 & Feb 16, 2027",
      name: "Hotel Vrundavan, Bayad",
      address: "Hotel Vrundavan, Bayad, Gujarat, India",
      eventsSummary: "Wedding Ceremony (9:00 AM) & Grand Reception (6:00 PM)",
      mapQuery: "Hotel Vrundavan, Bayad, Gujarat, India",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotel+Vrundavan+Bayad+Gujarat+India",
      appleMapsUrl: "https://maps.apple.com/?q=Hotel+Vrundavan+Bayad+Gujarat+India",
      parkingNote: "Valet & guest parking available at the hotel entrance."
    }
  ],
  days: [
    {
      id: "day1",
      shortTitle: "Feb 7",
      tabLabel: "Feb 7 · Engagement",
      dateDisplay: "7 FEBRUARY 2027",
      dayOfWeek: "Sunday",
      venueId: "sharnai",
      shortVenue: "Sharnai Party Plot, Bayad",
      fullVenue: "Sharnai Party Plot, Bayad / Varena Road, Bayad, Gujarat 383325",
      coverSummary: "Engagement Ceremony",
      events: [
        {
          time: "11:00 AM",
          startISO: "2027-02-07T11:00:00+05:30",
          durationMin: 180,
          title: "Engagement Ceremony",
          icon: "engagement",
          attire: "Traditional Indian Festive",
          description: "Ring ceremony and joyful blessings as our families come together."
        }
      ]
    },
    {
      id: "day2",
      shortTitle: "Feb 9",
      tabLabel: "Feb 9 · Carnival",
      dateDisplay: "9 FEBRUARY 2027",
      dayOfWeek: "Tuesday",
      venueId: "choila",
      shortVenue: "At Home, Choila, Gujarat",
      fullVenue: "Choila, Gujarat, India",
      coverSummary: "Ganesh, Grah Shanti & Carnival Night",
      events: [
        {
          time: "Morning",
          startISO: "2027-02-09T09:00:00+05:30",
          durationMin: 120,
          title: "Ganesh Sthapana",
          icon: "ganesha",
          attire: "Traditional Morning Wear",
          description: "Invoking Lord Ganesha's divine blessings for an auspicious beginning."
        },
        {
          time: "Afternoon",
          startISO: "2027-02-09T14:00:00+05:30",
          durationMin: 120,
          title: "Grah Shanti",
          icon: "grahshanti",
          attire: "Traditional Puja Attire",
          description: "Sacred Vedic havan and prayers for harmony, peace, and prosperity."
        },
        {
          time: "Evening",
          startISO: "2027-02-09T19:00:00+05:30",
          durationMin: 180,
          title: "Carnival Night",
          icon: "carnival",
          attire: "Colorful Festive Chic",
          description: "A vibrant evening of lights, music, games, and joyful celebration."
        }
      ]
    },
    {
      id: "day3",
      shortTitle: "Feb 10",
      tabLabel: "Feb 10 · Rituals",
      dateDisplay: "10 FEBRUARY 2027",
      dayOfWeek: "Wednesday",
      venueId: "choila",
      shortVenue: "At Home, Choila, Gujarat",
      fullVenue: "Choila, Gujarat, India",
      coverSummary: "Mameru, Haldi & Garba",
      events: [
        {
          time: "11:00 AM",
          startISO: "2027-02-10T11:00:00+05:30",
          durationMin: 120,
          title: "Mameru",
          icon: "kalash",
          attire: "Festive Ethnic",
          description: "Joyous maternal family blessings, rituals, and heartfelt gifts."
        },
        {
          time: "5:00 PM",
          startISO: "2027-02-10T17:00:00+05:30",
          durationMin: 120,
          title: "Haldi",
          icon: "haldi",
          attire: "Shades of Yellow & Ivory",
          description: "Sacred turmeric blessings filled with laughter, marigolds, and music."
        },
        {
          time: "8:00 PM",
          startISO: "2027-02-10T20:00:00+05:30",
          durationMin: 180,
          title: "Garba",
          icon: "garba",
          attire: "Chaniya Choli & Kediyu",
          description: "An evening of swirling rhythms, dandiya beats, and festive celebration."
        }
      ]
    },
    {
      id: "day4",
      shortTitle: "Feb 11",
      tabLabel: "Feb 11 · Wedding",
      dateDisplay: "11 FEBRUARY 2027",
      dayOfWeek: "Thursday",
      venueId: "vrundavan",
      shortVenue: "Hotel Vrundavan, Bayad",
      fullVenue: "Hotel Vrundavan, Bayad, Gujarat, India",
      coverSummary: "Wedding Ceremony",
      events: [
        {
          time: "9:00 AM",
          startISO: "2027-02-11T09:00:00+05:30",
          durationMin: 180,
          title: "Wedding Ceremony",
          icon: "mandap",
          attire: "Royal Traditional Indian",
          description: "Sacred Saat Phere under the mandap as two souls unite as one."
        }
      ]
    },
    {
      id: "day5",
      shortTitle: "Feb 16",
      tabLabel: "Feb 16 · Reception",
      dateDisplay: "16 FEBRUARY 2027",
      dayOfWeek: "Tuesday",
      venueId: "vrundavan",
      shortVenue: "Hotel Vrundavan, Bayad",
      fullVenue: "Hotel Vrundavan, Bayad, Gujarat, India",
      coverSummary: "Grand Reception",
      events: [
        {
          time: "6:00 PM",
          startISO: "2027-02-16T18:00:00+05:30",
          durationMin: 180,
          title: "Reception",
          icon: "reception",
          attire: "Royal Evening & Formal Ethnic",
          description: "An elegant evening celebrating the newlyweds with dinner, music, and blessings."
        }
      ]
    }
  ]
};
