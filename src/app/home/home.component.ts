import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ServiceCategory {
  id: string;
  formValue: string;
  title: string;
  icon: string;
  image: string;
  items: string[];
}

export interface Stat {
  value: string;
  label: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface TeamContact {
  name: string;
  phone: string;
}

export interface WhyFeature {
  icon: string;
  title: string;
  desc: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  menuOpen = false;
  toggleMenu(): void { this.menuOpen = !this.menuOpen; }
  closeMenu(): void { this.menuOpen = false; }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    if (event.target.innerWidth > 768 && this.menuOpen) {
      this.menuOpen = false;
    }
  }

  showScrollTop = false;

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.showScrollTop = window.pageYOffset > 400;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollTo(sectionId: string): void {
    this.closeMenu();
    const el = document.getElementById(sectionId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  readonly phone1 = '9422041251';
  readonly phone2 = '9172141251';
  readonly phone3 = '9960141251';
  readonly phone4 = '8856941251';
  readonly email = 'saiauto1100@gmail.com';
  readonly whatsappUrl = `https://wa.me/91${this.phone1}?text=${encodeURIComponent('नमस्कार, मला RTO सेवेबाबत माहिती हवी आहे.')}`;
  readonly mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Mahalaxmi+Chambers+Vakhar+Bhag+Sangli+416416';
  readonly currentYear = new Date().getFullYear();

  teamContacts: TeamContact[] = [
    { name: 'दिलीप पवार', phone: '9422041251' },
    { name: 'रवी', phone: '9172141251' },
    { name: 'संदेश', phone: '9960141251' },
    { name: 'स्वप्निल', phone: '8856941251' }
  ];

  stats: Stat[] = [
    { value: '15+', label: 'वर्षांचा अनुभव', icon: '📅' },
    { value: '5000+', label: 'समाधानी ग्राहक', icon: '😊' },
    { value: '50+', label: 'RTO सेवा', icon: '📋' },
    { value: '24/7', label: 'फोन व WhatsApp सपोर्ट', icon: '📞' }
  ];

  serviceCategories: ServiceCategory[] = [
    {
      id: 'dl',
      formValue: 'Driving Licence',
      title: 'ड्रायव्हिंग लायसन्स सेवा',
      icon: '🪪',
      image: 'assets/services/dl.jpg',
      items: [
        'Learner Licence (LLR) नवीन काढणे',
        'Permanent Driving Licence',
        'Driving Licence Renewal',
        'Duplicate Driving Licence',
        'Driving Licence Address Change',
        'Name / Date of Birth Correction',
        'Addition of Vehicle Class',
        'International Driving Permit (IDP)',
        'Driving Licence Extract',
        'Driving Test Appointment Booking'
      ]
    },
    {
      id: 'rc',
      formValue: 'Vehicle Registration',
      title: 'वाहन नोंदणी सेवा (RC)',
      icon: '🚗',
      image: 'assets/services/rc.jpg',
      items: [
        'New Vehicle Registration',
        'Temporary Registration',
        'Permanent Registration',
        'RC Smart Card / RC Book',
        'Duplicate RC',
        'RC Renewal',
        'RC Address Change',
        'Ownership Transfer',
        'Hypothecation Addition',
        'Hypothecation Termination',
        'NOC – No Objection Certificate',
        'Inter-State Vehicle Transfer',
        'Re-registration of Vehicle',
        'Vehicle Registration Cancellation',
        'Fitness Certificate'
      ]
    },
    {
      id: 'permit',
      formValue: 'Permit',
      title: 'वाहन परवाना सेवा (Permit)',
      icon: '📄',
      image: 'assets/services/permit.jpg',
      items: [
        'New Permit',
        'National Permit',
        'Tourist Permit',
        'Goods Carrier Permit',
        'Passenger Vehicle Permit',
        'Permit Renewal',
        'Permit Transfer',
        'Permit Duplicate'
      ]
    },
    {
      id: 'other',
      formValue: 'Other',
      title: 'इतर RTO सेवा',
      icon: '⚙️',
      image: 'assets/services/other.jpg',
      items: [
        'Fancy Number Booking',
        'High Security Registration Plate (HSRP)',
        'PUC Certificate',
        'Motor Vehicle Tax Payment',
        'E-Challan Status / Payment Assistance',
        'Vehicle Details / RC Extract',
        'Mobile Number Update in RC',
        'Vehicle Colour Change Permission',
        'Engine / Chassis Number Correction',
        'CNG / LPG Endorsement',
        'Vehicle Fitness Renewal',
        'Vehicle Scrapping / Deregistration'
      ]
    },
    {
      id: 'insurance',
      formValue: 'Insurance',
      title: 'विमा व संबंधित सेवा',
      icon: '🛡️',
      image: 'assets/services/insurance.jpg',
      items: [
        'New Vehicle Insurance',
        'Insurance Renewal',
        'Third-Party Insurance',
        'Comprehensive Insurance',
        'Insurance Claim Assistance',
        'Vehicle Inspection Coordination'
      ]
    },
    {
      id: 'commercial',
      formValue: 'Other',
      title: 'व्यावसायिक वाहन सेवा',
      icon: '🚛',
      image: 'assets/services/commercial.jpg',
      items: [
        'Taxi Registration',
        'Auto Rickshaw Registration',
        'Goods Vehicle Registration',
        'School Bus Registration',
        'Passenger Bus Registration',
        'Commercial Vehicle Fitness',
        'Commercial Permit Renewal',
        'National Permit',
        'Commercial Vehicle Tax'
      ]
    }
  ];

  whyFeatures: WhyFeature[] = [
    { icon: '⚡', title: 'जलद सेवा', desc: 'सर्व कामे कमीत कमी वेळेत पूर्ण करून दिली जातात.' },
    { icon: '🔒', title: 'विश्वासार्ह', desc: 'सर्व कागदपत्रे व प्रक्रिया पारदर्शकपणे हाताळली जाते.' },
    { icon: '💰', title: 'परवडणारे दर', desc: 'योग्य किंमतीत सर्वोत्तम सेवा देण्याचा आमचा प्रयत्न.' },
    { icon: '🛡️', title: 'इन्शुरन्स सूट', desc: 'सर्व वाहनांचे इन्शुरन्स योग्य डिस्काउंटसह मिळते.' },
    { icon: '💨', title: 'PUC सेंटर', desc: 'सर्व प्रकारच्या वाहनांचे PUC सर्टिफिकेट उपलब्ध.' },
    { icon: '📞', title: '24/7 सपोर्ट', desc: 'कधीही फोनद्वारे मार्गदर्शन व सहाय्य उपलब्ध.' }
  ];

  testimonials: Testimonial[] = [
    {
      name: 'राजेश पाटील',
      role: 'व्यावसायिक वाहन मालक',
      text: 'साई ऑटो कन्सल्टंट यांच्याकडून मला नॅशनल परमिट आणि फिटनेस सर्टिफिकेट मिळवण्यास खूप मदत झाली. काम वेळेत आणि योग्य किंमतीत झाले.',
      rating: 5
    },
    {
      name: 'सुनीता देशमुख',
      role: 'खाजगी वाहन मालक',
      text: 'माझ्या नवीन कारचे रजिस्ट्रेशन आणि इन्शुरन्स दोन्ही एकाच ठिकाणी झाले. खूप चांगली सेवा आणि प्रामाणिक सल्ला.',
      rating: 5
    },
    {
      name: 'अमित जाधव',
      role: 'टॅक्सी चालक',
      text: 'ड्रायव्हिंग लायसन्स रिन्यूअल आणि बॅजसाठी मी यांच्याकडे आलो. सर्व कागदपत्रे व्यवस्थित हाताळली. सर्वांना शिफारस करतो.',
      rating: 5
    }
  ];

  formData = { name: '', phone: '', service: '', message: '' };
  formSubmitted = false;

  getServiceWhatsAppUrl(serviceTitle: string): string {
    const text = `नमस्कार, मला "${serviceTitle}" बाबत माहिती हवी आहे.`;
    return `https://wa.me/91${this.phone1}?text=${encodeURIComponent(text)}`;
  }

  inquireService(cat: ServiceCategory): void {
    this.formData.service = cat.formValue;
    this.scrollTo('contact');
  }

  onSubmit(): void {
    if (!this.formData.name || !this.formData.phone) return;
    this.formSubmitted = true;
    const text = `नमस्कार, मी ${this.formData.name}. फोन: ${this.formData.phone}. सेवा: ${this.formData.service || 'सामान्य चौकशी'}. संदेश: ${this.formData.message || '-'}`;
    const waUrl = `https://wa.me/91${this.phone1}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
    setTimeout(() => {
      this.formSubmitted = false;
      this.formData = { name: '', phone: '', service: '', message: '' };
    }, 3000);
  }

  ngOnInit(): void {}
}
