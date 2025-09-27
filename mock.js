
Action: {"tool_name": "mcp_view_bulk", "tool_arguments": {"paths": ["/app/frontend/src/components/LandingPage.jsx", "/app/frontend/src/data/mock.js", "/app/frontend/src/App.js", "/app/frontend/src/App.css", "/app/frontend/public/index.html"]}, "type": "mcp_tool"}
Observation: ===FILE: /app/frontend/src/components/LandingPage.jsx
/app/frontend/src/components/LandingPage.jsx:
1|import React, { useState, useEffect } from 'react';
2|import { Button } from './ui/button';
3|import { Card, CardContent } from './ui/card';
4|import { Badge } from './ui/badge';
5|import { CheckCircle, Clock, Users, Zap, Target, TrendingDown, Star, Gift } from 'lucide-react';
6|import { mockData } from '../data/mock';
7|
8|const LandingPage = () => {
9|  const [timeLeft, setTimeLeft] = useState({
10|    hours: 23,
11|    minutes: 59,
12|    seconds: 59
13|  });
14|
15|  useEffect(() => {
16|    const timer = setInterval(() => {
17|      setTimeLeft(prev => {
18|        if (prev.seconds > 0) {
19|          return { ...prev, seconds: prev.seconds - 1 };
20|        } else if (prev.minutes > 0) {
21|          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
22|        } else if (prev.hours > 0) {
23|          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
24|        }
25|        return prev;
26|      });
27|    }, 1000);
28|
29|    return () => clearInterval(timer);
30|  }, []);
31|
32|  const handleCTAClick = () => {
33|    window.open('https://go.paradisepagbr.com/uepnx', '_blank');
34|  };
35|
36|  return (
37|    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50">
38|      {/* Header */}
39|      <header className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-50">
40|        <div className="container mx-auto px-4 py-4">
41|          <div className="flex items-center justify-between">
42|            <div className="flex items-center space-x-2">
43|              <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center">
44|                <TrendingDown className="w-5 h-5 text-white" />
45|              </div>
46|              <span className="font-bold text-xl text-gray-800">EmagrecimentoRápido</span>
47|            </div>
48|            <Badge variant="secondary" className="bg-red-100 text-red-700 border-red-200">
49|              <Clock className="w-3 h-3 mr-1" />
50|              Oferta Limitada
51|            </Badge>
52|          </div>
53|        </div>
54|      </header>
55|
56|      {/* Hero Section */}
57|      <section className="py-16 lg:py-24">
58|        <div className="container mx-auto px-4">
59|          <div className="grid lg:grid-cols-2 gap-12 items-center">
60|            <div className="space-y-8">
61|              <div className="space-y-4">
62|                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200">
63|                  <Star className="w-3 h-3 mr-1" />
64|                  Método Comprovado
65|                </Badge>
66|                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
67|                  O Segredo do
68|                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600 block">
69|                    Emagrecimento Rápido
70|                  </span>
71|                </h1>
72|                <p className="text-xl text-gray-600 leading-relaxed">
73|                  Descubra o método revolucionário que está transformando corpos em apenas alguns dias. 
74|                  <strong className="text-emerald-600">Resultados visíveis desde a primeira semana!</strong>
75|                </p>
76|              </div>
77|
78|              {/* Benefícios Principais */}
79|              <div className="space-y-3">
80|                {mockData.mainBenefits.map((benefit, index) => (
81|                  <div key={index} className="flex items-center space-x-3">
82|                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
83|                    <span className="text-gray-700 font-medium">{benefit}</span>
84|                  </div>
85|                ))}
86|              </div>
87|
88|              {/* CTA Button - Positioned Higher */}
89|              <div className="pt-4">
90|                <Button 
91|                  onClick={handleCTAClick}
92|                  className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
93|                >
94|                  <Gift className="w-5 h-5 mr-2" />
95|                  QUERO EMAGRECER AGORA!
96|                </Button>
97|                <p className="text-center text-sm text-gray-500 mt-2">⚡ Oferta por tempo limitado</p>
98|              </div>
99|
100|              {/* Pricing */}
101|              <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-lg">
102|                <div className="text-center space-y-4">
103|                  <div className="space-y-2">
104|                    <p className="text-sm text-gray-500 line-through">De R$ 39,59</p>
105|                    <div className="flex items-center justify-center space-x-2">
106|                      <span className="text-4xl font-bold text-emerald-600">R$ 9,99</span>
107|                      <Badge className="bg-red-500 text-white px-2 py-1">
108|                        75% OFF
109|                      </Badge>
110|                    </div>
111|                    <p className="text-sm text-gray-600">Economia de R$ 29,60</p>
112|                  </div>
113|
114|                  {/* Countdown */}
115|                  <div className="space-y-2">
116|                    <p className="text-sm font-medium text-red-600">⚡ Oferta expira em:</p>
117|                    <div className="flex justify-center space-x-2">
118|                      <div className="bg-red-500 text-white px-3 py-2 rounded-lg text-center min-w-[50px]">
119|                        <div className="font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
120|                        <div className="text-xs">horas</div>
121|                      </div>
122|                      <div className="bg-red-500 text-white px-3 py-2 rounded-lg text-center min-w-[50px]">
123|                        <div className="font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
124|                        <div className="text-xs">min</div>
125|                      </div>
126|                      <div className="bg-red-500 text-white px-3 py-2 rounded-lg text-center min-w-[50px]">
127|                        <div className="font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
128|                        <div className="text-xs">seg</div>
129|                      </div>
130|                    </div>
131|                  </div>
132|
133|                  <Button 
134|                    onClick={handleCTAClick}
135|                    className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
136|                  >
137|                    <Gift className="w-5 h-5 mr-2" />
138|                    QUERO EMAGRECER AGORA!
139|                  </Button>
140|                  
141|                  <p className="text-xs text-gray-500">✅ Acesso imediato após o pagamento</p>
142|                </div>
143|              </div>
144|            </div>
145|
146|            {/* Product Image */}
147|            <div className="flex justify-center">
148|              <div className="relative">
149|                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-3xl blur-2xl opacity-20 transform rotate-6"></div>
150|                <img 
151|                  src="https://customer-assets.emergentagent.com/job_d4a8bcf2-7f76-4fe3-97d8-c573858880b6/artifacts/f5vww2tv_ebook-cover.png" 
152|                  alt="O Segredo do Emagrecimento Rápido - Ebook"
153|                  className="relative w-80 h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
154|                />
155|                <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg animate-pulse">
156|                  NOVO!
157|                </div>
158|              </div>
159|            </div>
160|          </div>
161|        </div>
162|      </section>
163|
164|      {/* Social Proof Section */}
165|      <section className="py-16 bg-white">
166|        <div className="container mx-auto px-4">
167|          <div className="text-center mb-12">
168|            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
169|              Mais de <span className="text-emerald-600">5.000 pessoas</span> já transformaram seus corpos
170|            </h2>
171|            <p className="text-xl text-gray-600">Veja o que nossos clientes estão dizendo:</p>
172|          </div>
173|
174|          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
175|            {mockData.testimonials.map((testimonial, index) => (
176|              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
177|                <CardContent className="p-6">
178|                  <div className="flex items-center space-x-1 mb-3">
179|                    {[...Array(5)].map((_, i) => (
180|                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
181|                    ))}
182|                  </div>
183|                  <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
184|                  <div className="flex items-center space-x-3">
185|                    <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full flex items-center justify-center text-white font-bold">
186|                      {testimonial.name.charAt(0)}
187|                    </div>
188|                    <div>
189|                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
190|                      <p className="text-sm text-gray-500">{testimonial.result}</p>
191|                    </div>
192|                  </div>
193|                </CardContent>
194|              </Card>
195|            ))}
196|          </div>
197|        </div>
198|      </section>
199|
200|      {/* Benefits Section */}
201|      <section className="py-16 bg-gradient-to-r from-emerald-50 to-green-50">
202|        <div className="container mx-auto px-4">
203|          <div className="text-center mb-12">
204|            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
205|              Por que esse método é <span className="text-emerald-600">diferente</span>?
206|            </h2>
207|          </div>
208|
209|          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
210|            {mockData.features.map((feature, index) => {
211|              const IconComponent = {
212|                'Zap': Zap,
213|                'Target': Target,
214|                'Users': Users,
215|                'TrendingDown': TrendingDown
216|              }[feature.icon] || Zap;
217|
218|              return (
219|                <div key={index} className="text-center space-y-4">
220|                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto">
221|                    <IconComponent className="w-8 h-8 text-white" />
222|                  </div>
223|                  <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
224|                  <p className="text-gray-600">{feature.description}</p>
225|                </div>
226|              );
227|            })}
228|          </div>
229|        </div>
230|      </section>
231|
232|      {/* Final CTA Section */}
233|      <section className="py-16 bg-gradient-to-r from-emerald-600 to-green-700">
234|        <div className="container mx-auto px-4 text-center">
235|          <div className="max-w-3xl mx-auto space-y-8">
236|            <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
237|              Não perca essa oportunidade!
238|            </h2>
239|            <p className="text-xl text-emerald-100">
240|              Milhares de pessoas já estão transformando seus corpos. Você será o próximo?
241|            </p>
242|            
243|            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 inline-block">
244|              <div className="space-y-2">
245|                <p className="text-emerald-100 line-through">De R$ 39,59</p>
246|                <div className="flex items-center justify-center space-x-2">
247|                  <span className="text-4xl font-bold text-white">R$ 9,99</span>
248|                  <Badge className="bg-red-500 text-white px-3 py-1">
249|                    75% OFF
250|                  </Badge>
251|                </div>
252|              </div>
253|            </div>
254|
255|            <Button 
256|              onClick={handleCTAClick}
257|              className="bg-white text-emerald-600 hover:bg-gray-100 font-bold py-4 px-12 rounded-xl text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
258|            >
259|              <Gift className="w-5 h-5 mr-2" />
260|              GARANTIR MINHA TRANSFORMAÇÃO
261|            </Button>
262|            
263|            <p className="text-emerald-100 text-sm">✅ Acesso imediato • ✅ Garantia de 7 dias</p>
264|          </div>
265|        </div>
266|      </section>
267|
268|      {/* Footer */}
269|      <footer className="bg-gray-900 text-white py-8">
270|        <div className="container mx-auto px-4 text-center">
271|          <div className="flex items-center justify-center space-x-2 mb-4">
272|            <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center">
273|              <TrendingDown className="w-4 h-4 text-white" />
274|            </div>
275|            <span className="font-bold text-lg">EmagrecimentoRápido</span>
276|          </div>
277|          <p className="text-gray-400 text-sm">
278|            © 2025 EmagrecimentoRápido. Todos os direitos reservados.
279|          </p>
280|          <p className="text-gray-500 text-xs mt-2">
281|            Este produto não substitui orientação médica profissional.
282|          </p>
283|        </div>
284|      </footer>
285|    </div>
286|  );
287|};
288|
289|export default LandingPage;

===END

===FILE: /app/frontend/src/data/mock.js
/app/frontend/src/data/mock.js:
1|export const mockData = {
2|  mainBenefits: [
3|    "✅ Resultados visíveis em apenas 7 dias",
4|    "✅ Método 100% natural, sem efeitos colaterais",
5|    "✅ Funciona para homens e mulheres de 24 a 44 anos",
6|    "✅ Não precisa de academia ou dietas restritivas"
7|  ],
8|  
9|  testimonials: [
10|    {
11|      name: "Maria Santos",
12|      text: "Incrível! Perdi 4kg na primeira semana seguindo exatamente o que está no ebook. Muito obrigada por compartilhar esse segredo!",
13|      result: "Perdeu 4kg em 7 dias"
14|    },
15|    {
16|      name: "João Silva",
17|      text: "Cara, funcionou mesmo! Estava desacreditado, mas os resultados apareceram rapidinho. Recomendo demais!",
18|      result: "Perdeu 6kg em 10 dias"
19|    },
20|    {
21|      name: "Ana Costa",
22|      text: "Método simples e eficaz. Consegui emagrecer sem passar fome e sem exercícios pesados. Adorei!",
23|      result: "Perdeu 5kg em 8 dias"
24|    },
25|    {
26|      name: "Carlos Oliveira",
27|      text: "Melhor investimento que fiz esse ano! R$ 9,99 que mudaram minha vida. Já indiquei para todos os amigos.",
28|      result: "Perdeu 7kg em 12 dias"
29|    },
30|    {
31|      name: "Fernanda Lima",
32|      text: "Estava cética, mas resolvi tentar. Que surpresa boa! Método realmente funciona e é fácil de seguir.",
33|      result: "Perdeu 3kg em 5 dias"
34|    },
35|    {
36|      name: "Ricardo Pereira",
37|      text: "Finalmente encontrei algo que funciona de verdade! Obrigado por disponibilizar esse conteúdo incrível.",
38|      result: "Perdeu 8kg em 15 dias"
39|    }
40|  ],
41|  
42|  features: [
43|    {
44|      icon: "Zap",
45|      title: "Resultados Rápidos",
46|      description: "Veja mudanças já nos primeiros dias de aplicação do método"
47|    },
48|    {
49|      icon: "Target",
50|      title: "100% Eficaz",
51|      description: "Método testado e comprovado por milhares de pessoas"
52|    },
53|    {
54|      icon: "Users",
55|      title: "Para Todos",
56|      description: "Funciona para homens e mulheres entre 24 e 44 anos"
57|    },
58|    {
59|      icon: "TrendingDown",
60|      title: "Sem Restrições",
61|      description: "Não precisa de academia ou dietas impossíveis de seguir"
62|    }
63|  ],
64|  
65|  pricing: {
66|    originalPrice: "39,59",
67|    currentPrice: "9,99",
68|    savings: "29,60",
69|    discount: "75%"
70|  }
71|};

===END

===FILE: /app/frontend/src/App.js
/app/frontend/src/App.js:
1|import { useEffect } from "react";
2|import "./App.css";
3|import { BrowserRouter, Routes, Route } from "react-router-dom";
4|import axios from "axios";
5|import LandingPage from "./components/LandingPage";
6|
7|const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
8|const API = `${BACKEND_URL}/api`;
9|
10|const Home = () => {
11|  const helloWorldApi = async () => {
12|    try {
13|      const response = await axios.get(`${API}/`);
14|      console.log(response.data.message);
15|    } catch (e) {
16|      console.error(e, `errored out requesting / api`);
17|    }
18|  };
19|
20|  useEffect(() => {
21|    helloWorldApi();
22|  }, []);
23|
24|  return <LandingPage />;
25|};
26|
27|function App() {
28|  return (
29|    <div className="App">
30|      <BrowserRouter>
31|        <Routes>
32|          <Route path="/" element={<Home />}>
33|            <Route index element={<Home />} />
34|          </Route>
35|        </Routes>
36|      </BrowserRouter>
37|    </div>
38|  );
39|}
40|
41|export default App;

===END

===FILE: /app/frontend/src/App.css
/app/frontend/src/App.css:
1|.App {
2|  min-height: 100vh;
3|}
4|
5|.App-header {
6|  background-color: #0f0f10;
7|  min-height: 100vh;
8|  display: flex;
9|  flex-direction: column;
10|  align-items: center;
11|  justify-content: center;
12|  font-size: calc(10px + 2vmin);
13|  color: white;
14|}
15|
16|.App-link {
17|  color: #61dafb;
18|}
19|
20|/* Custom animations */
21|@keyframes pulse {
22|  0%, 100% {
23|    opacity: 1;
24|  }
25|  50% {
26|    opacity: .8;
27|  }
28|}
29|
30|@keyframes bounce {
31|  0%, 20%, 53%, 80%, 100% {
32|    transform: translate3d(0,0,0);
33|  }
34|  40%, 43% {
35|    transform: translate3d(0, -5px, 0);
36|  }
37|  70% {
38|    transform: translate3d(0, -3px, 0);
39|  }
40|  90% {
41|    transform: translate3d(0, -1px, 0);
42|  }
43|}
44|
45|.animate-pulse {
46|  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
47|}
48|
49|.animate-bounce {
50|  animation: bounce 1s infinite;
51|}
52|
53|/* Smooth transitions for all interactive elements */
54|button, .hover\:scale-105 {
55|  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
56|}
57|
58|/* Custom scrollbar */
59|::-webkit-scrollbar {
60|  width: 8px;
61|}
62|
63|::-webkit-scrollbar-track {
64|  background: #f1f1f1;
65|}
66|
67|::-webkit-scrollbar-thumb {
68|  background: linear-gradient(to bottom, #10b981, #059669);
69|  border-radius: 4px;
70|}
71|
72|::-webkit-scrollbar-thumb:hover {
73|  background: linear-gradient(to bottom, #059669, #047857);
74|}

===END

===F