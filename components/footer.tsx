export default function Footer() {
  return (
    <footer className="bg-primary px-6 py-12 text-gray-400 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">
              Contacto
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:froimoviciabogados@gmail.com"
                  className="transition-colors hover:text-accent"
                >
                  froimoviciabogados@gmail.com
                </a>
              </li>
              <li>+54 11 4371-4927 / 5158</li>
              <li>Av. Corrientes 1464, Piso 17, Of. 1703</li>
              <li>Edificio Lex Tower, CABA</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">
              WhatsApp
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://wa.me/5491150073233"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  Dr. Jorge Froimovici
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5491158639411"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  Dr. Emanuel Froimovici
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5491124569334"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  Dr. Mauricio Furmanski
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Horarios</h4>
            <ul className="space-y-2 text-sm">
              <li>Lunes a Viernes</li>
              <li>9:00 a 18:00 hs</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs">
          <p>
            &copy; {new Date().getFullYear()} Froimovici &amp; Asociados.
            Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
