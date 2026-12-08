'use client';
import React, { useRef } from 'react';
import { Container } from '../ui/Container';
import { Instagram, ArrowRight } from 'lucide-react';

export function InsideOptimumSection() {
  
  // Data array for the 4 Instagram posts
  const posts = [
    {
      id: 'DZaD8rACbRa',
      vehicle: 'BMW M340i',
      service: 'PPF INSTALLATION',
      url: 'https://www.instagram.com/p/DZaD8rACbRa/',
      videoUrl: 'https://scontent-gmp1-1.cdninstagram.com/o1/v/t2/f2/m86/AQOvjlBAoUoofSOydJ81ipdOZ7LvbND1KERdf3V7ecz4kMiWfdwwmsvB7aP4Rpx77uUJG3KiN1fgVPsu7iZXenph_EbsOTVKRXz2qHA.mp4?_nc_cat=102&_nc_sid=5e9851&_nc_ht=scontent-gmp1-1.cdninstagram.com&_nc_ohc=V6gslFpgiVYQ7kNvwGsNlui&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTY4NTQ5MjYxMjcxNzMxNywiYXNzZXRfYWdlX2RheXMiOjQ1LCJ2aV91c2VjYXNlX2lkIjoxMDA5OSwiZHVyYXRpb25fcyI6NzgsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=cacdabd0ab034267&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC81QjQyQTBBMDUwMkZFREYxQTBEMzY5NUIzRDMyM0E5QV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyLzQyNEE4NEI5NTIwQTlCOEFGM0E0MkIxMjk3NDk3REFGX2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACaK7J7Hyrz-BRUCKAJDMywXQFOszMzMzM0YEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=yvGkF_EkOIvpcdfMqGo8aQ&_nc_ss=7c689&_nc_zt=28&oh=00_AQD0FbKPMAV7NmgK7NOF2_NxGhAuyVG_xMVbjM1UiIQ-9Q&oe=6A66A9F3',
      displayUrl: 'https://scontent-gmp1-1.cdninstagram.com/v/t51.71878-15/720073127_988526484154802_2615545702562029953_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=109&ig_cache_key=MzkxNjQ2MDE4OTQzMTczOTQ4Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5oZHIudmlkZW9fZGVmYXVsdF9jb3Zlcl9mcmFtZS5DMyJ9&_nc_ohc=eVKdG_Md-PoQ7kNvwGlhAAZ&_nc_oc=Adq8mbEsde_b6ySarwj5dhdfFmJ9TqUBEQjqb89GLsK6n9r8N-8fAWD6iJvdyxRP994&_nc_zt=23&se=-1&_nc_ht=scontent-gmp1-1.cdninstagram.com&_nc_gid=yvGkF_EkOIvpcdfMqGo8aQ&_nc_ss=7c689&oh=00_AQC61g1IRZkWIJC0eS94M63Zc-Gll4-j8Z6syG6CqtfpOQ&oe=6A6A79A1',
    },
    {
      id: 'Dap2zxSIzoE',
      vehicle: 'SKODA KYLAQ',
      service: 'PPF + CERAMIC',
      url: 'https://www.instagram.com/p/Dap2zxSIzoE/',
      videoUrl: 'https://scontent-iad3-2.cdninstagram.com/o1/v/t2/f2/m86/AQMWevEXVOrhcuH4tFIYQwifLbG2iq-8ZxIeHxY_Y_FVwjSfD8foniCpZt4jLOaDIvHCWaWUWQpp0q08qc4xEqc4ERmN620-V8mzweA.mp4?_nc_cat=105&_nc_sid=5e9851&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_ohc=M7WRHEl0w4MQ7kNvwGJKHM9&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MjQxNTQ0OTg2ODk0NjU0MywiYXNzZXRfYWdlX2RheXMiOjE0LCJ2aV91c2VjYXNlX2lkIjoxMDA5OSwiZHVyYXRpb25fcyI6ODksInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=a8a7c4a888e1308f&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC83QTRBNDcyQ0IzNDJCRDJDNDYyNzlCNUFCOUEyNEM5N192aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyLzVFNEFFRTdGRTc2N0Y5MkFBQjFGODI1OUNGRUIzMUE3X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACbescr217XKCBUCKAJDMywXQFZd0vGp--cYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=9obCQ1wxTH01T7SOrEs23g&_nc_ss=7ca8c&_nc_zt=28&oh=00_AQDponlLmFzrl7G5qvS46PIpbXbZN1WlW91PoDJu6-LhmQ&oe=6A66B3DE',
      displayUrl: 'https://scontent-iad6-1.cdninstagram.com/v/t51.71878-15/743876656_962333060168361_7301372770036196133_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=107&ig_cache_key=MzkzODkyMDQwMTIzNDc3MDQzNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fZGVmYXVsdF9jb3Zlcl9mcmFtZS5DMyJ9&_nc_ohc=8GdsXebnKhYQ7kNvwFQphUL&_nc_oc=AdrDiwGFYzUR4cd1RCPbKQGCDh-YTVIWcWIUtEmoUnfBiEFoXnR2OYFgqSYI52CNGwc&_nc_zt=23&_nc_ht=scontent-iad6-1.cdninstagram.com&_nc_gid=9obCQ1wxTH01T7SOrEs23g&_nc_ss=7ca8c&oh=00_AQAVIB8tTlYobWUwJnmMevho-UNlCN-I6XlCoCIYjBNdHg&oe=6A6AAB9D',
    },
    {
      id: 'Dac8sV0i1ai',
      vehicle: 'LEXUS RX 350H',
      service: 'INSIDE-OUT DETAIL',
      url: 'https://www.instagram.com/p/Dac8sV0i1ai/',
      videoUrl: 'https://scontent-nrt1-2.cdninstagram.com/o1/v/t2/f2/m86/AQOht8WJuCJR4YhLAOFKp7rgrMg67Y_GtvBdIVE7j5tIE25iQqzb74fz-7nhvpAo-cM-eaDnMFldONmugXzyV6NgL3hk2OMFDCWZG50.mp4?_nc_cat=107&_nc_sid=5e9851&_nc_ht=scontent-nrt1-2.cdninstagram.com&_nc_ohc=kEg2MWhSWq8Q7kNvwGcudPm&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6Mjc4MTMyMDg2NTYwMDkzMSwiYXNzZXRfYWdlX2RheXMiOjE9LCJ2aV91c2VjYXNlX2lkIjoxMDA5OSwiZHVyYXRpb25fcyI6NjAsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=7d50ff11ae9001b6&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8xNzRERTJDQzIxMkYyNkUwQTk0MjAxNkU2QkYxMjA4M192aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyL0NDNDdBM0Y1QjU5REE4NjBBRTk0OTgyRTYyNjkyREEwX2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACbG1pqjl-bwCRUCKAJDMywXQE4MzMzMzM0YEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=2YBd-Dbaq5UMFO-JPlKjWg&_nc_ss=72689&_nc_zt=28&oh=00_AQAa8zGRxbqEThSGenn9KufwqDrhfvklb_KXQibfEPOWCQ&oe=6A66B888',
      displayUrl: 'https://scontent-nrt1-1.cdninstagram.com/v/t51.71878-15/731447723_1121559940466969_8528167963730183887_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=103&ig_cache_key=MzkzNTI4NzEwNDI5MjczODcyMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5oZHIudmlkZW9fZGVmYXVsdF9jb3Zlcl9mcmFtZS5DMyJ9&_nc_ohc=p5GhBsHbNjwQ7kNvwF9slqd&_nc_oc=AdoBO0T1_7v5ol8_FdC-Q2EWyGXQlufyW0bHfduvzslhiTBUF2U51-afpyQpDCb_UFdghNZdOQz4LlzII9rK9K7v&_nc_zt=23&se=-1&_nc_ht=scontent-nrt1-1.cdninstagram.com&_nc_gid=2YBd-Dbaq5UMFO-JPlKjWg&_nc_ss=72689&oh=00_AQALq01gsPOd7BkpYnFf8HB48QuOL6cwgAUSshO2DbhM5w&oe=6A6A7C13',
    },
    {
      id: 'Da5mKAiofmq',
      vehicle: 'VOLVO S90',
      service: 'INSIDE-OUT DETAIL',
      url: 'https://www.instagram.com/p/Da5mKAiofmq/',
      videoUrl: 'https://scontent-ams2-1.cdninstagram.com/o1/v/t2/f2/m86/AQPyUGrSJPjDvIKuWx71A2F0Kwmpt1qRHK7IvcWHGW4aAsY21-ximMUoM_Yfl4UaBKb-d12hPJeea2Ef7daicH6ZuCpFUCv3ZR63bDQ.mp4?_nc_cat=110&_nc_sid=5e9851&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_ohc=_kff5NhGAo0Q7kNvwEyiofO&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQUQuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTM0MjMwNzczMTM2NzI4MSwiYXNzZXRfYWdlX2RheXMiOjcsInZpX3VzZWNhc2VfaWQiOjEyMzc0LCJkdXJhdGlvbl9zIjo2NiwidXJsZ2VuX3NvdXJjZSI6Ind3dyJ9&ccb=17-1&vs=b63ac17a18d4dd7d&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC9CMjQ5Q0I3OTQ3NjE2OEM5ODhDNzU2ODBGN0FDQjQ5M192aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyL0M3NDhEQjY2NjEzOTYzNjFBRTcyQTJCOThBMDREOTg4X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACbilY_4y7TiBBUCKAJDMywXQFCiXjU_fO4YEmRhc2hfYmFzZWxpbmVfMV92MREAdfAHZazBAQA&_nc_gid=yhHEOT1qWh29XiHOUfrLiA&_nc_ss=72689&_nc_zt=28&oh=00_AQADWTMqeqetc5ZGSc8ViDKaUBIo-TFD2jlGMDbHPw-OJA&oe=6A66B053',
      displayUrl: 'https://scontent-ams2-1.cdninstagram.com/v/t51.71878-15/749981553_1014247531475443_7587777429855547449_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=104&ig_cache_key=Mzk0MzM1MDc2MjI4MjgwOTc3MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5oZHIudmlkZW9fZGVmYXVsdF9jb3Zlcl9mcmFtZS5DMyJ9&_nc_ohc=O4tlj6tcWhIQ7kNvwFEY3h8&_nc_oc=AdrabmvJGrgJYtVTBRCvlnQ3tlRJMfxwtDste7Bt7yHI2NANg5VdByt7bQJV3vkbdqwCVGw9Fv5nU4Cppue9vXov&_nc_zt=23&se=-1&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_gid=yhHEOT1qWh29XiHOUfrLiA&_nc_ss=72689&oh=00_AQBKKzU_ipKub0PbYDqHkkmy2LZaMEu_uW0OQo5NdPJLRw&oe=6A6A9D31',
    }
  ];

  const marques = [
    'BMW M340I', 'LEXUS RX 350H', 'VOLVO S90', 'AUDI A6', 'TOYOTA INNOVA HYCROSS', 
    'TATA HARRIER', 'VW VIRTUS GT', 'JEEP COMPASS', 'MAHINDRA SCORPIO-N', 'TOYOTA FORTUNER', 
    'MERCEDES E220D', 'KIA SELTOS', 'BMW 740I', 'PORSCHE 911', 'SKODA KYLAQ',
    'BMW M340I', 'LEXUS RX 350H', 'VOLVO S90', 'AUDI A6', 'TOYOTA INNOVA HYCROSS', 
    'TATA HARRIER', 'VW VIRTUS GT', 'JEEP COMPASS', 'MAHINDRA SCORPIO-N', 'TOYOTA FORTUNER', 
    'MERCEDES E220D', 'KIA SELTOS', 'BMW 740I', 'PORSCHE 911', 'SKODA KYLAQ'
  ];

  return (
    <section className="relative w-full bg-obsidian pt-[clamp(100px,8vw,160px)] overflow-hidden border-t border-white/5">
      <Container className="px-4 md:px-8">
        
        {/* Block A: Header Area */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <span className="text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-6">
            Inside Optimum
          </span>
          <h2 className="font-display font-normal text-soft-white leading-[1.1] mb-6 text-[clamp(44px,5vw,72px)] tracking-tight">
            See the work.<br />
            <span className="text-muted-silver">Not the marketing.</span>
          </h2>
          <p className="text-[15px] md:text-[17px] text-silver font-light leading-[1.7] max-w-[440px]">
            Real cars. Real work. Straight from the studio.
          </p>
        </div>

        {/* Block B: Instagram Video Grid (Horizontal Snap on Mobile, 4-col on Desktop) */}
        <div className="flex items-center justify-between lg:hidden mb-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-silver">
            Swipe studio reels →
          </span>
          <span className="text-[10px] font-mono text-white/40">4 REELS</span>
        </div>
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-4 hide-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-4 lg:gap-6 w-auto lg:w-full mb-14 md:mb-24">
          {posts.map((post) => (
            <div 
              key={post.id}
              className="group flex flex-col overflow-hidden relative w-[70vw] sm:w-[260px] lg:w-auto shrink-0 snap-center aspect-[9/16] bg-carbon/20 rounded-sm cursor-pointer border border-white/5"
              onMouseEnter={(e) => {
                const video = e.currentTarget.querySelector('video');
                if (video) video.play().catch(() => {});
              }}
              onMouseLeave={(e) => {
                const video = e.currentTarget.querySelector('video');
                if (video) video.pause();
              }}
              onClick={() => window.open(post.url, '_blank', 'noopener,noreferrer')}
            >
              {/* Background Thumbnail */}
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-[1.03] transition-transform duration-700 ease-out z-0"
                style={{ backgroundImage: `url(${post.displayUrl})` }}
              />

              {/* Autoplay Video (Hidden until hover) */}
              {post.videoUrl && (
                <video 
                  src={post.videoUrl}
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"
                />
              )}
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500 z-20" />
              
              {/* Play Button Icon (Removed since it plays on hover naturally, keeping UI cleaner) */}

              {/* Top Right Instagram Icon */}
              <div className="absolute top-4 right-4 z-30">
                <Instagram className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
              </div>

              {/* Bottom Text Content */}
              <div className="relative z-30 mt-auto p-6 flex flex-col translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-[16px] md:text-[18px] font-bold uppercase tracking-[0.05em] text-white mb-1">
                  {post.vehicle}
                </h3>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-orange-brand">
                  {post.service}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* See More Link Block */}
        <div className="flex justify-center w-full mb-[clamp(60px,8vw,120px)]">
          <a 
            href="https://www.instagram.com/optimum_detailerz" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-carbon/50 group-hover:border-orange-brand/50 group-hover:bg-orange-brand/10 transition-all duration-500">
              <Instagram className="w-5 h-5 text-soft-white group-hover:text-orange-brand transition-colors duration-500" />
            </div>
            <div className="flex items-center gap-3 border-b border-white/10 group-hover:border-orange-brand pb-1 transition-colors duration-500">
              <span className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.15em] text-muted-silver group-hover:text-soft-white transition-colors duration-500">
                Explore More on Instagram
              </span>
              <ArrowRight className="w-4 h-4 text-muted-silver group-hover:text-orange-brand group-hover:translate-x-1 transition-all duration-500" />
            </div>
          </a>
        </div>

      </Container>

      {/* Block C: Marquee Strip */}
      <div className="w-full bg-[#101011] border-y border-white/5 py-8 overflow-hidden relative flex items-center">
        {/* Left & Right Fade Gradients */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#101011] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#101011] to-transparent z-10" />
        
        {/* Animated Marquee Track */}
        <div className="flex whitespace-nowrap animate-[marquee_40s_linear_infinite]">
          {marques.map((marque, i) => (
            <div key={i} className="flex items-center">
              <span className="text-[13px] md:text-[14px] font-bold uppercase tracking-[0.2em] text-muted-silver hover:text-gold-brand transition-colors px-6 md:px-10">
                {marque}
              </span>
              <span className="text-white/10 text-xs">·</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
