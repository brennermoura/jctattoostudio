import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Truck, Factory, Home, Building, Recycle, Shield, Clock, Phone } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Coleta Residencial',
    description: 'Coleta regular de resíduos domiciliares com horários flexíveis e equipe especializada.',
    features: ['Coleta seletiva', 'Horários flexíveis', 'Equipe treinada', 'Relatórios mensais'],
    price: 'A partir de R$ 89/mês'
  },
  {
    icon: Building,
    title: 'Coleta Comercial',
    description: 'Soluções personalizadas para empresas, condomínios e estabelecimentos comerciais.',
    features: ['Frequência personalizada', 'Containers adequados', 'Certificados ambientais', 'Suporte 24/7'],
    price: 'Orçamento personalizado'
  },
  {
    icon: Factory,
    title: 'Resíduos Industriais',
    description: 'Tratamento especializado para resíduos industriais com total conformidade ambiental.',
    features: ['Análise laboratorial', 'Tratamento especializado', 'Documentação completa', 'Rastreabilidade total'],
    price: 'Consulte-nos'
  },
  {
    icon: Shield,
    title: 'Resíduos Perigosos',
    description: 'Manuseio seguro de materiais perigosos com licenças e certificações necessárias.',
    features: ['Equipe especializada', 'Equipamentos de segurança', 'Licenças ambientais', 'Transporte seguro'],
    price: 'Consulte-nos'
  },
  {
    icon: Recycle,
    title: 'Reciclagem',
    description: 'Processamento e transformação de materiais recicláveis em novos produtos.',
    features: ['Separação automática', 'Processamento moderno', 'Venda de materiais', 'Relatórios detalhados'],
    price: 'Parceria comercial'
  },
  {
    icon: Truck,
    title: 'Transporte Especializado',
    description: 'Frota moderna com rastreamento GPS para transporte seguro e eficiente.',
    features: ['Rastreamento GPS', 'Frota moderna', 'Motoristas treinados', 'Seguro total'],
    price: 'Por demanda'
  }
];

export default function Services() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Oferecemos soluções completas em gerenciamento de resíduos, 
            desde a coleta até o tratamento final, sempre com foco na sustentabilidade.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                <CardDescription className="text-gray-600">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Features */}
                <div className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Price */}
                <div className="pt-4 border-t">
                  <div className="text-lg font-semibold text-green-600 mb-3">
                    {service.price}
                  </div>
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => scrollToSection('contact')}
                  >
                    Solicitar Orçamento
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="bg-green-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Por que escolher a EcoWaste?
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Somos referência no mercado com anos de experiência e compromisso com a sustentabilidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <Clock className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Pontualidade</h4>
              <p className="text-sm text-gray-600">Coletas sempre no horário combinado</p>
            </div>
            <div className="text-center">
              <Shield className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Certificações</h4>
              <p className="text-sm text-gray-600">Todas as licenças ambientais em dia</p>
            </div>
            <div className="text-center">
              <Recycle className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Sustentabilidade</h4>
              <p className="text-sm text-gray-600">Processos 100% ecológicos</p>
            </div>
            <div className="text-center">
              <Phone className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Suporte 24/7</h4>
              <p className="text-sm text-gray-600">Atendimento sempre disponível</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}