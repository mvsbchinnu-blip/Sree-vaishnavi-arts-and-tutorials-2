/* Edit institutional details and WhatsApp routing here. */
export const institution = {
  name: 'Sree Vaishnavi Arts and Tutorials',
  address: 'ICT computer lane, VR colony,kurnool',
  phone: '9848014384',
  email: 'ajmsudheer@gmail.com',
  whatsapp: [
    { id: 'academic', label: 'Academic classes teacher', number: '+91 9848014384' },
    { id: 'creative', label: 'Chess & drawing teacher', number: '+91 9533569808' }
  ],
  mapEmbedUrl: '',
  socials: [],
  courses: [
    { title: 'Academic Tuition', whatsappContact: 'academic', description: 'Personalized academic guidance and learning support.', icon: 'book' },
    { title: 'Chess Classes', whatsappContact: 'creative', description: 'Develop strategic thinking and chess skills through guided practice.', icon: 'math' },
    { title: 'Drawing Classes', whatsappContact: 'creative', description: 'Explore drawing techniques and creative expression.', icon: 'palette' }
  ],
  faculty: [
    { name: 'Sudheer', subject: 'Academics', experience: '6+ years', photo: '' },
    { name: 'Sudheendra', subject: 'Drawing & Chess', experience: '6+ years', photo: '' }
  ],
  gallery: []
};
// Course: { title, description, details, whatsappContact, icon: 'book' | 'palette' | 'math' }
// Faculty: { name, subject, experience, photo }
// Gallery: { src, alt, caption }
// Social: { label, url }
