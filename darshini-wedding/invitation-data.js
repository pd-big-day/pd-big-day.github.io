/**
 * ============================================================================
 *  DARSHINI & PARTH | E-WEDDING INVITATION CONFIGURATION
 * ============================================================================
 */
window.DEFAULT_INVITATION_DATA = {
  mantra: "|| Shree Ganeshaya Namah ||",
  prelude: "Together with our families",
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
  weddingDateISO: "2027-02-07T09:00:00+05:30",
  closingLine: "Your presence and blessings mean the world to us",
  rsvp: {
    enabled: true,
    cardLabel: "Darshini Side",
    whatsappNumber: "", // e.g. "919876543210" (country code + digits, no +)
    webhookUrl: "https://script.google.com/macros/s/AKfycbxTNXv-LIH5F8P0XWduaLTmvEX6SLCJtRJFCdnDYIMDQ74eTO8UAP4jHCR3ugON7Jw-MA/exec",     // Google Apps Script URL for spreadsheet RSVPs
    deadline: "Kindly RSVP by January 20, 2027",
    note: "Please let us know which celebrations you will grace with your presence."
  },
  venues: [
    {
      id: "sharnai",
      badge: "Feb 7, 2027",
      name: "Sharnai Party Plot, Bayad",
      address: "Bayad / Varena Road, Bayad, Gujarat 383325, India",
      eventsSummary: "Engagement Ceremony",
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
      eventsSummary: "Wedding Ceremony (9:00 AM) & Grand Reception",
      mapQuery: "Hotel Vrundavan, Bayad, Gujarat, India",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotel+Vrundavan+Bayad+Gujarat+India",
      appleMapsUrl: "https://maps.apple.com/?q=Hotel+Vrundavan+Bayad+Gujarat+India",
      parkingNote: "Valet & guest parking available at the hotel entrance."
    }
  ],
  days: [
    {
      id: "day1",
      tabLabel: "Feb 7 • Engagement",
      dateDisplay: "7 FEBRUARY 2027",
      dayOfWeek: "Sunday",
      venueId: "sharnai",
      shortVenue: "Sharnai Party Plot, Bayad",
      fullVenue: "Sharnai Party Plot, Bayad / Varena Road, Bayad, Gujarat 383325",
      coverSummary: "Engagement Ceremony",
      events: [
        {
          time: "11:00 AM",
          title: "Engagement Ceremony",
          icon: "engagement",
          attire: "Traditional Indian Festive",
          description: "Ring ceremony and joyful blessings as our families come together."
        }
      ]
    },
    {
      id: "day2",
      tabLabel: "Feb 9 • Puja & Carnival",
      dateDisplay: "9 FEBRUARY 2027",
      dayOfWeek: "Tuesday",
      venueId: "choila",
      shortVenue: "At Home, Choila, Gujarat",
      fullVenue: "Choila, Gujarat, India",
      coverSummary: "Ganesh, Grah Shanti & Carnival Night",
      events: [
        {
          time: "Morning",
          title: "Ganesh Sthapana",
          icon: "ganesha",
          attire: "Traditional Morning Wear",
          description: "Invoking Lord Ganesha's divine blessings for an auspicious beginning."
        },
        {
          time: "Afternoon",
          title: "Grah Shanti",
          icon: "grahshanti",
          attire: "Traditional Puja Attire",
          description: "Sacred Vedic havan and prayers for harmony, peace, and prosperity."
        },
        {
          time: "Evening",
          title: "Carnival Night",
          icon: "carnival",
          attire: "Colorful Festive Chic",
          description: "A vibrant evening of lights, music, games, and joyful celebration."
        }
      ]
    },
    {
      id: "day3",
      tabLabel: "Feb 10 • Pre-Wedding",
      dateDisplay: "10 FEBRUARY 2027",
      dayOfWeek: "Wednesday",
      venueId: "choila",
      shortVenue: "At Home, Choila, Gujarat",
      fullVenue: "Choila, Gujarat, India",
      coverSummary: "Mameru, Haldi & Garba",
      events: [
        {
          time: "11:00 AM",
          title: "Mameru",
          icon: "kalash",
          attire: "Festive Ethnic",
          description: "Joyous maternal family blessings, rituals, and heartfelt gifts."
        },
        {
          time: "5:00 PM",
          title: "Haldi",
          icon: "haldi",
          attire: "Shades of Yellow & Ivory",
          description: "Sacred turmeric blessings filled with laughter, marigolds, and music."
        },
        {
          time: "8:00 PM",
          title: "Garba",
          icon: "garba",
          attire: "Chaniya Choli & Kediyu",
          description: "An evening of swirling rhythms, dandiya beats, and festive celebration."
        }
      ]
    },
    {
      id: "day4",
      tabLabel: "Feb 11 • Wedding",
      dateDisplay: "11 FEBRUARY 2027",
      dayOfWeek: "Thursday",
      venueId: "vrundavan",
      shortVenue: "Hotel Vrundavan, Bayad",
      fullVenue: "Hotel Vrundavan, Bayad, Gujarat, India",
      coverSummary: "Wedding Ceremony",
      events: [
        {
          time: "9:00 AM",
          title: "Wedding Ceremony",
          icon: "mandap",
          attire: "Royal Traditional Indian",
          description: "Sacred Saat Phere under the mandap as two souls unite as one."
        }
      ]
    },
    {
      id: "day5",
      tabLabel: "Feb 16 • Reception",
      dateDisplay: "16 FEBRUARY 2027",
      dayOfWeek: "Tuesday",
      venueId: "vrundavan",
      shortVenue: "Hotel Vrundavan, Bayad",
      fullVenue: "Hotel Vrundavan, Bayad, Gujarat, India",
      coverSummary: "Grand Reception",
      events: [
        {
          time: "Evening · Time TBA",
          title: "Reception",
          icon: "reception",
          attire: "Royal Evening & Formal Ethnic",
          description: "An elegant evening celebrating the newlyweds with dinner, music, and blessings."
        }
      ]
    }
  ]
};
