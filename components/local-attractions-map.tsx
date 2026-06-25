'use client';

import { MapPin } from 'lucide-react';

export function LocalAttractionsMap() {
  const postcode = 'IP14 5XS';
  
  // Encode the search query for nearby restaurants and attractions
  const mapEmbedUrl = `https://www.google.com/maps/embed/v1/search?key=AIzaSyBFw0Qbyq9zTFTd-tUqqo6YD6DJ&q=restaurants+attractions+near+${encodeURIComponent(postcode)}&zoom=12`;

  return (
    <div className="mb-16">
      <h3 className="font-serif text-2xl font-light text-foreground mb-4 text-center">
        Local Food & Attractions
      </h3>
      <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
        Discover the best restaurants, pubs, and attractions near Clamp Farm Pool Barn
      </p>
      
      {/* Map Container */}
      <div className="relative w-full h-[500px] rounded-lg overflow-hidden border border-border shadow-lg">
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d39288.87159165829!2d0.9739487!3d52.2265088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d85a1f9d1e9c7d%3A0x1000000000000000!2sIP14%205XS%2C%20UK!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus`}
          title="Local Restaurants and Attractions Map"
        />
      </div>

      {/* Featured Local Spots */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#b8956a] flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-medium text-foreground mb-1">Stowmarket Town</h4>
              <p className="text-sm text-muted-foreground">3 miles - Market town with shops, restaurants & cafes</p>
            </div>
          </div>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#b8956a] flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-medium text-foreground mb-1">Bury St Edmunds</h4>
              <p className="text-sm text-muted-foreground">10 miles - Historic cathedral town with dining & shopping</p>
            </div>
          </div>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#b8956a] flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-medium text-foreground mb-1">Suffolk Countryside</h4>
              <p className="text-sm text-muted-foreground">Beautiful walks, nature reserves & rural attractions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
