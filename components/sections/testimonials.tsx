import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Charlotte",
    location: "Sofia, Bulgaria",
    text: "This was a lovely place to stay with a large family. The house is gorgeous and really felt like a home. Great size living room and dining room for hosting larger groups and great size kitchen too!The pool was fabulous and really added to the overall fun of the weekend. Also that the only shower in the house is the en-suite - which we were fine with but just so people are aware. The main bathroom just has a bath.  However, would be nice to have some logs provided to use in the gorgeous fireplace, as the living room is so grand with big windows and no curtains it did get a little chilly at times. Overall would love to come and stay again in the future.",
    rating: 5,
  },
  {
    name: "Lee Marsden",
    location: "Bucharest, Romania",
    text: "My wife and I stayed with our adult children and grandchildren, 11 in total. Ken the owner was brilliant and very helpful. The property is amazing and very spacious, plenty of space for us all, 2 large tables that we sat around to eat and tables in the garden for the BBQ, There was plenty of pots and pans to cook for us all. The swimming pool was brilliant, large enough for us all to be in together very clean and well maintained.We had 4 cars and we easily parked, Tesco just up the road but we arranged a delivery to make things easier.There is a washing machine and tumble dryer which was great as we needed it.You need to remember this is a converted barn on farm land, there will be cobwebs etc, this did not worry us at all, the home is clean and well kept.We all had a great time and may well go back as we had such a great time. Thank you x",
    rating: 5,
  },
  {
    name: "Matt",
    location: "Munich, Germany",
    text: "A long weekend spent with friends and family and a great location. The house was fab and the garden was so nice to enjoy with the glorious weather.  The pool was amazing, great temperature.  Ken was a great host, with some lovely recommendations for local eateries. Really nice to chat with.  You have a fairly big Tesco within a 10 minute walk or 2 minute drive. It's close to the nearest town with plenty of places to eat and drink.  Would 100% book again.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-gold mb-3">
            Guest Reviews
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
            What Our Guests Say
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Discover why Clamp Farm Barn should be your next family retreat getaway.         
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-card p-8 rounded-2xl border border-white/10 transition-colors hover:border-gold/30 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold/15" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-gold text-gold"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div>
                <p className="font-display text-lg font-medium text-foreground">
                  {testimonial.name}
                </p>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
