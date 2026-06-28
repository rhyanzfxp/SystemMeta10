import Header from '@/views/components/meta10/header'
import Footer from '@/views/components/meta10/footer'
import WhatsAppFloat from '@/views/components/meta10/whatsapp-float'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
