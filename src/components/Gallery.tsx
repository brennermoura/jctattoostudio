// import { useState } from "react";
// import { Dialog, DialogContent } from "@/components/ui/dialog";
// import { Badge } from "@/components/ui/badge";
// import { X } from "lucide-react";

// const galleryItems = [
//   {
//     id: 1,
//     title: "Frota de Coleta Moderna",
//     category: "Equipamentos",
//     image:
//       "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
//     description:
//       "Nossa frota moderna com tecnologia GPS e baixa emissão de poluentes.",
//   },
//   {
//     id: 2,
//     title: "Centro de Reciclagem",
//     category: "Instalações",
//     image:
//       "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop",
//     description:
//       "Instalações modernas para processamento e reciclagem de materiais.",
//   },
//   {
//     id: 3,
//     title: "Coleta Seletiva Residencial",
//     category: "Serviços",
//     image: "/images/ResidentialRecycling.jpg",
//     description: "Atendimento residencial com coleta seletiva especializada.",
//   },
//   {
//     id: 4,
//     title: "Tratamento de Resíduos Industriais",
//     category: "Serviços",
//     image:
//       "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop",
//     description:
//       "Tratamento especializado para resíduos industriais e perigosos.",
//   },
//   {
//     id: 5,
//     title: "Equipe Especializada",
//     category: "Equipe",
//     image:
//       "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop",
//     description:
//       "Profissionais treinados e certificados em segurança ambiental.",
//   },
//   {
//     id: 6,
//     title: "Containers e Equipamentos",
//     category: "Equipamentos",
//     image:
//       "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?w=800&h=600&fit=crop",
//     description:
//       "Diversos tipos de containers para diferentes tipos de resíduos.",
//   },
//   {
//     id: 7,
//     title: "Laboratório de Análises",
//     category: "Instalações",
//     image:
//       "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop",
//     description:
//       "Laboratório próprio para análise e classificação de resíduos.",
//   },
//   {
//     id: 8,
//     title: "Certificações Ambientais",
//     category: "Certificações",
//     image:
//       "https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?w=800&h=600&fit=crop",
//     description: "Todas as certificações e licenças ambientais necessárias.",
//   },
// ];

// const categories = [
//   "Todos",
//   "Equipamentos",
//   "Instalações",
//   "Serviços",
//   "Equipe",
//   "Certificações",
// ];

// export default function Gallery() {
//   const [selectedCategory, setSelectedCategory] = useState("Todos");
//   const [selectedImage, setSelectedImage] = useState<
//     (typeof galleryItems)[0] | null
//   >(null);

//   const filteredItems =
//     selectedCategory === "Todos"
//       ? galleryItems
//       : galleryItems.filter((item) => item.category === selectedCategory);

//   return (
//     <section id="gallery" className="py-20 bg-gray-50">
//       <div className="container mx-auto px-4">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//             Nossa Galeria
//           </h2>
//           <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
//             Conheça nossas instalações, equipamentos e equipe especializada em
//             gerenciamento de resíduos.
//           </p>

//           {/* Category Filter */}
//           <div className="flex flex-wrap justify-center gap-3">
//             {categories.map((category) => (
//               <Badge
//                 key={category}
//                 variant={selectedCategory === category ? "default" : "outline"}
//                 className={`cursor-pointer px-4 py-2 text-sm transition-colors ${
//                   selectedCategory === category
//                     ? "bg-green-600 hover:bg-green-700 text-white"
//                     : "border-green-600 text-green-600 hover:bg-green-50"
//                 }`}
//                 onClick={() => setSelectedCategory(category)}
//               >
//                 {category}
//               </Badge>
//             ))}
//           </div>
//         </div>

//         {/* Gallery Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {filteredItems.map((item) => (
//             <div
//               key={item.id}
//               className="group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
//               onClick={() => setSelectedImage(item)}
//             >
//               <div className="relative aspect-square">
//                 <img
//                   src={item.image}
//                   alt={item.title}
//                   className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                 <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
//                   <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
//                   <Badge
//                     variant="secondary"
//                     className="text-xs bg-white/20 text-white border-white/30"
//                   >
//                     {item.category}
//                   </Badge>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Modal */}
//         <Dialog
//           open={!!selectedImage}
//           onOpenChange={() => setSelectedImage(null)}
//         >
//           <DialogContent className="max-w-4xl p-0 overflow-hidden">
//             {selectedImage && (
//               <div className="relative">
//                 <button
//                   onClick={() => setSelectedImage(null)}
//                   className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//                 <div className="aspect-video">
//                   <img
//                     src={selectedImage.image}
//                     alt={selectedImage.title}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <div className="p-6">
//                   <div className="flex items-center space-x-3 mb-3">
//                     <h3 className="text-xl font-semibold text-gray-900">
//                       {selectedImage.title}
//                     </h3>
//                     <Badge
//                       variant="outline"
//                       className="border-green-600 text-green-600"
//                     >
//                       {selectedImage.category}
//                     </Badge>
//                   </div>
//                   <p className="text-gray-600">{selectedImage.description}</p>
//                 </div>
//               </div>
//             )}
//           </DialogContent>
//         </Dialog>
//       </div>
//     </section>
//   );
// }
