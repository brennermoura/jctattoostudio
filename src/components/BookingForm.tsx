import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Send, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  description: string;
  images: File[];
}

export default function BookingForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    description: "",
    images: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 5) {
      toast.error("Máximo de 5 imagens permitido");
      return;
    }
    setFormData((prev) => ({ ...prev, images: files }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      toast.error("Por favor, insira seu nome completo");
      return false;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error("Por favor, insira um endereço de e-mail válido");
      return false;
    }
    if (!formData.phone.trim()) {
      toast.error("Por favor, insira seu número de telefone");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Por favor, descreva sua ideia de tatuagem");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Formatar a mensagem para o WhatsApp
      const message = `Nova Solicitação de Agendamento!
Nome: ${formData.fullName}
E-mail: ${formData.email}
Telefone: ${formData.phone}
Ideia: ${formData.description}
${
  formData.images.length > 0
    ? `*${formData.images.length} imagem(ns) de referência anexada(s)*`
    : ""
}`;

      // Número do WhatsApp (substituir pelo número real do estúdio)
      const whatsappNumber = "+1234567890"; // Substituir pelo número real
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${whatsappNumber.replace(
        "+",
        ""
      )}?text=${encodedMessage}`;

      // Abrir WhatsApp em uma nova aba
      window.open(whatsappUrl, "_blank");

      // Mostrar mensagem de sucesso
      setIsSubmitted(true);
      toast.success("Solicitação enviada! Entraremos em contato em breve.");

      // Resetar o formulário após 3 segundos
      setTimeout(() => {
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          description: "",
          images: [],
        });
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      toast.error("Algo deu errado. Por favor, tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card className="text-center">
            <CardContent className="p-12">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">
                Solicitação Enviada com Sucesso!
              </h3>
              <p className="text-muted-foreground mb-6">
                Sua solicitação de agendamento foi enviada via WhatsApp.
                Revisaremos suas informações e entraremos em contato em até 24
                horas.
              </p>
              <p className="text-sm text-muted-foreground">
                Verifique seu WhatsApp para a mensagem enviada.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Agende Seu Horário
          </h2>
          <p className="text-xl text-muted-foreground">
            Pronto para transformar sua visão em arte? Preencha o formulário
            abaixo e enviaremos sua solicitação diretamente para o nosso
            WhatsApp para uma resposta rápida.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center">
              Solicitação de Agendamento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nome Completo */}
              <div className="space-y-2">
                <Label htmlFor="fullName">Nome Completo *</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    handleInputChange("fullName", e.target.value)
                  }
                  placeholder="Digite seu nome completo"
                  required
                />
              </div>

              {/* E-mail */}
              <div className="space-y-2">
                <Label htmlFor="email">Endereço de E-mail *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="seu.email@exemplo.com"
                  required
                />
              </div>

              {/* Telefone */}
              <div className="space-y-2">
                <Label htmlFor="phone">Número de Telefone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="+55 (11) 98765-4321"
                  required
                />
              </div>

              {/* Descrição */}
              <div className="space-y-2">
                <Label htmlFor="description">
                  Descreva Sua Ideia de Tatuagem *
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  placeholder="Conte-nos sobre sua ideia de tatuagem: estilo, tamanho, localização, cores, temas, etc. Quanto mais detalhes, melhor podemos ajudá-lo."
                  rows={5}
                  required
                />
              </div>

              {/* Upload de Imagens */}
              <div className="space-y-2">
                <Label htmlFor="images">Imagens de Referência (Opcional)</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <Label htmlFor="images" className="cursor-pointer">
                    <span className="text-sm text-muted-foreground">
                      Clique para enviar imagens de referência (máximo de 5
                      arquivos)
                    </span>
                    <Input
                      id="images"
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </Label>
                  {formData.images.length > 0 && (
                    <div className="mt-3">
                      <p className="text-sm text-green-600">
                        {formData.images.length} imagem(ns) selecionada(s)
                      </p>
                      <div className="flex flex-wrap gap-2 mt-2 justify-center">
                        {formData.images.map((file, index) => (
                          <span
                            key={index}
                            className="text-xs bg-muted px-2 py-1 rounded"
                          >
                            {file.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Botão de Enviar */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Enviando Solicitação...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Solicitação via WhatsApp
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                * Campos obrigatórios. Suas informações serão enviadas
                diretamente via WhatsApp para atenção imediata.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
