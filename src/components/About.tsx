import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Users, Clock, Heart } from "lucide-react";

export default function About() {
  const stats = [
    { icon: Award, label: "Anos de experiência", value: "20+" },
    { icon: Users, label: "Clientes satisfeitos", value: "500+" },
    { icon: Clock, label: "Horas tatuadas", value: "2000+" },
    { icon: Heart, label: "Tattoos premiadas", value: "10+" },
  ];

  const teamMembers = [
    {
      name: "João Carlos",
      role: "Sou tatuador premiado há mais de 20 anos. Especialista em traço fino, blackwork, minimalismo, realismo e old school, transformo suas ideias em arte na pele atemporal. Agende sua visita e vamos criar juntos a sua próxima obra de arte.",
      image:
        "https://scontent-gru2-1.xx.fbcdn.net/v/t39.30808-6/241096000_235702891894847_1057891960161283508_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=78gWn7-D_LcQ7kNvwGSNrR3&_nc_oc=AdmDKQtoiXPRGdcsNT6KaQ7wORMaCvALOh5W_m2y7BXHhLhdQQcZMNCxaBkvfnZHJQZuy6gixLII9nESPuatlgC_&_nc_zt=23&_nc_ht=scontent-gru2-1.xx&_nc_gid=_HEfZk-jo66by0dGUNeLUA&oh=00_AfXCkFNtaz7bmPUlvXwCajtuK0dXemanMFGpiBYlUkdjvg&oe=68A32190",
      specialties: [
        "Traço fino",
        "Blackwork",
        "Minimalista",
        "Realismo",
        "Old School",
      ],
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Sobre a JC Tattoo
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Desde 2005, criamos tatuagens excepcionais em um ambiente limpo e
            profissional. Nossa paixão é transformar suas ideias em obras de
            arte atemporais que você terá orgulho de exibir para sempre.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-red-500" />
                <div className="text-2xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Studio Philosophy */}
        <div className="max-w-5xl mx-auto mb-16">
          <h3 className="text-2xl font-bold mb-6 text-center">
            Nossa Filosofia
          </h3>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative">
              <img
                src="/images/logo.png"
                alt="Tattoo Artist Working on Client"
                className="rounded-lg "
              />
            </div>
            <div>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Acreditamos que toda tatuagem deve ser uma obra-prima. Nossa
                abordagem combina excelência técnica com visão artística,
                garantindo que cada peça não seja apenas uma tatuagem, mas uma
                obra de arte que reflita sua personalidade e história.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nosso estúdio mantém os mais altos padrões de limpeza e
                segurança, usando apenas equipamentos de primeira linha e
                seguindo protocolos de esterilização rigorosos. Temos o
                compromisso de tornar sua experiência com a tatuagem
                confortável, profissional e memorável.
              </p>
            </div>
          </div>
        </div>

        {/* Team */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center">
            Tatuador Especialista
          </h3>
          <div className="grid md:grid-cols-1 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h4 className="text-lg font-semibold mb-1">{member.name}</h4>
                  <p className="text-muted-foreground mb-4">{member.role}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.specialties.map((specialty, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
