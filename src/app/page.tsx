'use client'

import { useState, useEffect } from 'react'
import { CheckCircle, Star, Users, TrendingUp, Clock, Play, ArrowRight } from 'lucide-react'

export default function MetodoMidas() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 47,
    seconds: 32
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const testimonials = [
    {
      name: "Maria Silva",
      result: "R$ 12.847 no primeiro mês",
      text: "Nunca pensei que conseguiria faturar tanto sem aparecer. O método da Elida realmente funciona!"
    },
    {
      name: "João Santos",
      result: "R$ 18.230 em 45 dias",
      text: "Saí do zero para mais de 18k por mês. A estrutura é incrível e funciona mesmo!"
    },
    {
      name: "Ana Costa",
      result: "R$ 25.600 no segundo mês",
      text: "Estava desempregada e hoje faturo mais que meu antigo salário. Gratidão eterna!"
    }
  ]

  const handleButtonClick = () => {
    window.open('https://kiwify.app/L8IfZMy?afid=uwDMdS5O', '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">
      {/* Header com Urgência */}
      <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black py-3 text-center font-bold">
        <p className="text-sm md:text-base">
          🔥 OFERTA RELÂMPAGO: Termina em {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')} 🔥
        </p>
      </div>

      {/* Seção VSL - MOVIDA PARA O INÍCIO */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                ASSISTA AGORA
              </span>
              <br />
              <span className="text-white">
                À VSL QUE ESTÁ FAZENDO
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
                MILHARES FATURAREM ALTO
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Se você quer mudar de vida, <span className="text-yellow-400 font-bold">clique na veia</span> e veja com seus próprios olhos.
            </p>
            
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl mb-8 border-2 border-yellow-600">
              <div className="aspect-video bg-black rounded-lg flex items-center justify-center mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/20 to-red-600/20"></div>
                <div className="text-center z-10">
                  <div className="bg-red-600 rounded-full p-6 mb-4 animate-pulse">
                    <Play className="w-16 h-16 text-white fill-current" />
                  </div>
                  <p className="text-white text-2xl font-black mb-2">CLIQUE PARA ASSISTIR</p>
                  <p className="text-yellow-400 text-lg font-bold">A VSL que mudará sua vida</p>
                </div>
              </div>
            </div>

            <button 
              onClick={handleButtonClick}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-black text-2xl md:text-3xl px-12 py-6 rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl animate-pulse mb-8"
            >
              CLIQUE NA VEIA E ASSISTA AGORA
              <Play className="inline-block ml-3 w-8 h-8 fill-current" />
            </button>

            <p className="text-lg text-gray-400 italic">
              "Esta VSL já transformou a vida de mais de 7.000 pessoas"
            </p>
          </div>
        </div>
      </section>

      {/* Seção 1: Título Principal */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              O MÉTODO
            </span>
            <br />
            <span className="text-white">
              Que Está Fazendo Pessoas
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
              FATURAREM R$10 MIL
            </span>
            <br />
            <span className="text-white">Por Mês</span>
          </h2>
          <h3 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-8">
            — SEM PRECISAR APARECER —
          </h3>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Sem vender no WhatsApp • Sem criar conteúdo • Sem ser influencer
          </p>
          
          <button 
            onClick={handleButtonClick}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-black text-xl md:text-2xl px-12 py-6 rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl mb-8"
          >
            QUERO COMEÇAR AGORA
            <ArrowRight className="inline-block ml-3 w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Seção 2: Apresentação da Especialista */}
      <section className="bg-gradient-to-r from-gray-900 to-black py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="text-center md:text-left">
                <h3 className="text-3xl md:text-4xl font-black text-yellow-400 mb-6">
                  CONHEÇA ELIDA DIAS
                </h3>
                <p className="text-lg text-gray-300 mb-6">
                  De desempregada a <span className="text-green-400 font-bold">mais de R$10 MILHÕES em vendas</span>. 
                  Elida descobriu o método que mudou sua vida e agora ensina para milhares de pessoas.
                </p>
                <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black p-6 rounded-lg mb-6">
                  <p className="text-xl font-bold italic">
                    "Você não precisa ser influencer. Só precisa de uma estrutura certa e ação."
                  </p>
                  <p className="text-right mt-2 font-black">— Elida Dias</p>
                </div>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <div className="bg-green-600 px-4 py-2 rounded-full">
                    <span className="font-bold">R$10+ Milhões</span>
                  </div>
                  <div className="bg-blue-600 px-4 py-2 rounded-full">
                    <span className="font-bold">7.000+ Alunos</span>
                  </div>
                  <div className="bg-purple-600 px-4 py-2 rounded-full">
                    <span className="font-bold">5 Anos Ensinando</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-1 rounded-full inline-block">
                  <div className="bg-gray-800 p-8 rounded-full">
                    <div className="w-48 h-48 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-black font-black text-6xl">
                      ED
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 3: Prova Social */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl md:text-5xl font-black text-center text-yellow-400 mb-4">
              RESULTADOS REAIS
            </h3>
            <p className="text-xl text-center text-gray-300 mb-16">
              Mais de <span className="text-green-400 font-bold">7.000 alunos ativos</span> • 
              Milhares já faturando <span className="text-green-400 font-bold">acima de R$10 mil por mês</span>
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-yellow-600">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                  <div className="border-t border-gray-700 pt-4">
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-green-400 font-black text-lg">{testimonial.result}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <button 
                onClick={handleButtonClick}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-black text-xl px-10 py-5 rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl"
              >
                LIBERAR MEU MÉTODO MIDAS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 4: Oferta Irresistível */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-4xl md:text-5xl font-black text-yellow-400 mb-8">
              O QUE VOCÊ VAI RECEBER
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-yellow-600">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">Estrutura Pronta</h4>
                <p className="text-gray-300">Sistema completo para copiar e colar. Tudo mastigadinho para você.</p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-yellow-600">
                <Play className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">Treinamento Completo</h4>
                <p className="text-gray-300">Passo a passo detalhado. Do zero ao primeiro R$10 mil.</p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-yellow-600">
                <TrendingUp className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">Estratégia de Tráfego</h4>
                <p className="text-gray-300">Método validado para atrair clientes sem aparecer.</p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-yellow-600">
                <Users className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">Suporte Exclusivo</h4>
                <p className="text-gray-300">Comunidade VIP com a própria Elida Dias.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black p-8 rounded-xl mb-8">
              <p className="text-2xl font-black mb-4">INVESTIMENTO HOJE:</p>
              <div className="flex items-center justify-center gap-8 flex-wrap">
                <div className="text-center">
                  <p className="text-lg font-bold">12x de</p>
                  <p className="text-4xl font-black">R$20</p>
                </div>
                <div className="text-2xl font-black">OU</div>
                <div className="text-center">
                  <p className="text-lg font-bold">À vista</p>
                  <p className="text-4xl font-black">R$199</p>
                </div>
              </div>
            </div>

            <button 
              onClick={handleButtonClick}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-black text-2xl px-12 py-6 rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              FATURAR AINDA HOJE
            </button>
          </div>
        </div>
      </section>

      {/* Seção 5: Urgência e Escassez */}
      <section className="py-16 bg-gradient-to-r from-red-900 to-red-800">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <Clock className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h3 className="text-3xl md:text-4xl font-black text-white mb-6">
              OFERTA RELÂMPAGO!
            </h3>
            <p className="text-xl text-gray-200 mb-8">
              Esta promoção especial termina em poucas horas. Depois volta ao preço normal de R$497.
            </p>
            
            <div className="bg-black/50 p-6 rounded-xl mb-8">
              <p className="text-2xl font-black text-yellow-400 mb-4">
                TODO MUNDO JÁ ENTROU.
              </p>
              <p className="text-3xl font-black text-white">
                SÓ FALTA VOCÊ.
              </p>
            </div>

            <div className="flex justify-center items-center gap-4 text-2xl font-black mb-8">
              <div className="bg-red-600 px-4 py-2 rounded">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <span>:</span>
              <div className="bg-red-600 px-4 py-2 rounded">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <span>:</span>
              <div className="bg-red-600 px-4 py-2 rounded">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
            </div>

            <button 
              onClick={handleButtonClick}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-black text-xl px-10 py-5 rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl animate-pulse"
            >
              TODO MUNDO JÁ ENTROU. SÓ FALTA EU
            </button>
          </div>
        </div>
      </section>

      {/* Footer com CTA Final */}
      <footer className="bg-gradient-to-r from-yellow-600 to-yellow-500 py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-black text-black mb-6">
            NÃO PERCA ESTA OPORTUNIDADE!
          </h3>
          <p className="text-xl text-black mb-8 font-bold">
            Milhares já estão faturando. Sua hora é AGORA!
          </p>
          
          <button 
            onClick={handleButtonClick}
            className="bg-black hover:bg-gray-900 text-yellow-400 font-black text-2xl px-12 py-6 rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            GARANTIR MINHA VAGA AGORA
            <ArrowRight className="inline-block ml-3 w-6 h-6" />
          </button>
        </div>
      </footer>
    </div>
  )
}