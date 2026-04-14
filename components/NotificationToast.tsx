import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const nomes = [
  "Ana", "Maria", "Joana", "Carla", "Beatriz", "Helena", "Sofia",
  "Juliana", "Patrícia", "Daniela", "Rosa", "Elisa", "Marta",
  "Cláudia", "Fernanda", "Luciana", "Paula", "Natália", "Teresa"
];

const cidades = [
  "Maputo", "Matola", "Beira", "Xai-Xai", "Quelimane",
  "Tete", "Polana Cimento", "Jardim", "Alto Maé", "Inhambane",
  "Maxixe", "Gurúè", "Marracuene", "Zimpeto", "Boane",
];

export function NotificationToast() {
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    const mostrarNotificacao = () => {
      const nome = nomes[Math.floor(Math.random() * nomes.length)];
      const cidade = cidades[Math.floor(Math.random() * cidades.length)];
      const texto = `${nome} de ${cidade} entrou na página`;
      
      setNotification(texto);

      // Desaparece depois de 4 segundos
      setTimeout(() => {
        setNotification(null);
      }, 4000);
    };

    // Intervalo aleatório entre 6 e 12 segundos
    const scheduleNext = () => {
      const delay = Math.floor(Math.random() * 6000) + 6000;
      return setTimeout(() => {
        mostrarNotificacao();
        timerId = scheduleNext();
      }, delay);
    };

    let timerId = scheduleNext();

    return () => clearTimeout(timerId);
  }, []);

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: 20, x: -20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 20, x: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            position: 'fixed',
            bottom: '20px',
            left: '20px',
            background: 'rgba(0,0,0,0.85)',
            color: '#fff',
            padding: '12px 18px',
            borderRadius: '12px',
            boxShadow: '0 5px 20px rgba(0,0,0,0.5)',
            fontFamily: 'Arial, sans-serif',
            fontSize: '14px',
            zIndex: 9999,
            maxWidth: '280px',
          }}
        >
          <span>{notification}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
