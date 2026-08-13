export interface FitnessService {
  id: string;
  name: string;
  number: string;
  description: string;
  iconName: string;
}

export interface FitnessGoal {
  id: string;
  title: string;
  description: string;
}

export interface BusinessStrength {
  number: string;
  title: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  rating: number;
  text: string;
  tag: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  alt: string;
}

export const SATKAR_DATA = {
  businessName: "Satkar Fitness Club",
  shortName: "SFC",
  tagline: "MUZAFFARPUR",
  category: "Gym / Fitness Club",
  rating: 4.6,
  reviewCount: 366,
  address: "Satkar Complex, Sabji Mandi Rd, opposite Central Bank of India, Purani Bazar, Musahri, Muzaffarpur, Bihar 842001",
  shortLocation: "Purani Bazar, Muzaffarpur",
  primaryPhone: "07277568289",
  primaryPhoneRaw: "07277568289",
  instagramPhone: "7277568289",
  whatsappNumber: "917277568289",
  instagramUsername: "@satkarfitnessclub",
  instagramUrl: "https://www.instagram.com/satkarfitnessclub/",
  googleMapsUrl: "https://maps.google.com/?q=Satkar+Fitness+Club+Satkar+Complex+Purani+Bazar+Muzaffarpur",
  openingHours: "Current listed hours: Closes 11 AM · Reopens 4 PM",

  strengths: [
    {
      number: "01",
      title: "MODERN EQUIPMENT",
      description: "Train with modern, branded and advanced equipment."
    },
    {
      number: "02",
      title: "SUPPORTIVE TRAINERS",
      description: "Professional and supportive staff who provide guidance and training support."
    },
    {
      number: "03",
      title: "CLEAN ENVIRONMENT",
      description: "A neat, clean and comfortable environment for regular workouts."
    },
    {
      number: "04",
      title: "WOMEN-FRIENDLY",
      description: "A safe and comfortable environment for women, based on the supplied Google review summary and business listing."
    }
  ] as BusinessStrength[],

  services: [
    {
      id: "aerobics",
      number: "01",
      name: "Aerobics",
      description: "Energetic fitness sessions designed to keep movement active and engaging.",
      iconName: "Activity"
    },
    {
      id: "child-care",
      number: "02",
      name: "Child Care",
      description: "Child-care support available as listed by the fitness club.",
      iconName: "HeartHandshake"
    },
    {
      id: "crossfit",
      number: "03",
      name: "CrossFit",
      description: "Functional fitness training focused on strength, conditioning and varied movement.",
      iconName: "Flame"
    },
    {
      id: "cycling",
      number: "04",
      name: "Cycling",
      description: "Cycling-focused fitness sessions designed to add an energetic cardio element to training.",
      iconName: "Bike"
    },
    {
      id: "kickboxing",
      number: "05",
      name: "Kickboxing",
      description: "High-energy fitness training incorporating kickboxing techniques and movement.",
      iconName: "Swords"
    },
    {
      id: "personal-training",
      number: "06",
      name: "Personal Training",
      description: "Focused training support around individual fitness goals.",
      iconName: "UserCheck"
    },
    {
      id: "weight-training",
      number: "07",
      name: "Weight Training",
      description: "Strength-focused training using the gym's modern equipment.",
      iconName: "Dumbbell"
    },
    {
      id: "yoga-classes",
      number: "08",
      name: "Yoga Classes",
      description: "Movement and fitness sessions centered around yoga practice.",
      iconName: "Sparkles"
    },
    {
      id: "youth-classes",
      number: "09",
      name: "Youth Classes",
      description: "Fitness options designed for younger participants.",
      iconName: "Zap"
    },
    {
      id: "zumba",
      number: "10",
      name: "Zumba",
      description: "Dance-based fitness sessions designed to make workouts energetic and enjoyable.",
      iconName: "Music"
    }
  ] as FitnessService[],

  trainingGoals: [
    {
      id: "bodybuilding",
      title: "BODYBUILDING",
      description: "Build strength and work consistently toward your fitness goals."
    },
    {
      id: "weight-loss",
      title: "WEIGHT LOSS",
      description: "Stay active and consistent with a structured fitness routine."
    },
    {
      id: "strength-training",
      title: "STRENGTH TRAINING",
      description: "Focus on strength and progressive training using modern equipment."
    }
  ] as FitnessGoal[],

  reviews: [
    {
      id: "rev-1",
      rating: 5,
      text: "Good service with friendly staff and a super clean, comfortable gym for everyone.",
      tag: "Google Review Excerpt"
    },
    {
      id: "rev-2",
      rating: 5,
      text: "It’s a very good place to do workout with equipment and good price.",
      tag: "Google Review Excerpt"
    },
    {
      id: "rev-3",
      rating: 5,
      text: "Good workout place with good people and a very nice environment.",
      tag: "Google Review Excerpt"
    }
  ] as ReviewItem[],

  galleryCategories: [
    "All",
    "Gym",
    "Equipment",
    "Weight Training",
    "CrossFit",
    "Group Fitness",
    "Trainers",
    "Women's Space",
    "Gym Interior"
  ],

  galleryImages: [
    {
      id: "gal-1",
      title: "Modern Weight Training Floor",
      category: "Weight Training",
      imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
      alt: "Sample image representing modern weight training equipment"
    },
    {
      id: "gal-2",
      title: "CrossFit Functional Area",
      category: "CrossFit",
      imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
      alt: "Sample image representing functional CrossFit training space"
    },
    {
      id: "gal-3",
      title: "Clean & Comfortable Interior",
      category: "Gym Interior",
      imageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80",
      alt: "Sample image representing gym interior facilities"
    },
    {
      id: "gal-4",
      title: "Group Fitness Studio",
      category: "Group Fitness",
      imageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
      alt: "Sample image representing aerobics and group fitness space"
    },
    {
      id: "gal-5",
      title: "Women's Comfortable Workout Space",
      category: "Women's Space",
      imageUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80",
      alt: "Sample image representing comfortable space for women's workouts"
    },
    {
      id: "gal-6",
      title: "Advanced Branded Equipment",
      category: "Equipment",
      imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
      alt: "Sample image representing advanced strength equipment"
    },
    {
      id: "gal-7",
      title: "Dedicated Training Area",
      category: "Gym",
      imageUrl: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
      alt: "Sample image representing general gym training area"
    },
    {
      id: "gal-8",
      title: "Supportive Coaching & Guidance",
      category: "Trainers",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
      alt: "Sample image representing professional fitness coaching"
    }
  ] as GalleryItem[]
};

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SATKAR_DATA.whatsappNumber}?text=${encoded}`;
}
