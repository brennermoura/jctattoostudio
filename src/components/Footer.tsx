import { MapPin, Clock, Phone, Mail, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          {/* <div>
            <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-red-500" />
                <span className="text-muted-foreground">
                  123 Art Street, Downtown<br />
                  Los Angeles, CA 90210
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-red-500" />
                <span className="text-muted-foreground">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-red-500" />
                <span className="text-muted-foreground">info@tattoostudio.com</span>
              </div>
            </div>
          </div> */}

          {/* Operating Hours */}
          {/* <div>
            <h3 className="text-lg font-semibold mb-4">Operating Hours</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Monday - Thursday</span>
                <span>12:00 PM - 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Friday - Saturday</span>
                <span>11:00 AM - 9:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sunday</span>
                <span>12:00 PM - 6:00 PM</span>
              </div>
            </div>
          </div> */}

          {/* Social Media */}
          {/* <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="space-y-3">
              <a
                href="https://instagram.com/tattoostudio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
                <span>@tattoostudio</span>
              </a>
              <a
                href="https://facebook.com/tattoostudio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Facebook className="w-5 h-5" />
                <span>Tattoo Studio</span>
              </a>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Follow us for the latest work, studio updates, and tattoo inspiration!
            </p>
          </div> */}
        </div>

        {/* Bottom Bar */}
        <div className="border-t pt-3 text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} JC Tattoo Studio. Todos os direitos
            reservados. | Tattoos profissionais em Jardim Primavera.
          </p>
        </div>
      </div>
    </footer>
  );
}
