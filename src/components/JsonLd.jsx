import { contact, site } from '../data/content'

const primaryPhone = contact.phones.find((p) => p.primary) ?? contact.phones[0]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.name,
  description: site.heroIntro,
  email: contact.email,
  telephone: primaryPhone.tel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${contact.address.line1} ${contact.address.line2}`,
    addressLocality: 'Mumbai',
    postalCode: '400067',
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
}

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}