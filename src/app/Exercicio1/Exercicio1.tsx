const horaAtual = new Date().toLocaleTimeString('pt-BR', {
  hour: '2-digit',
  minute: '2-digit'
})

function saudacaoPorHora(data: Date) {
  const hora = data.getHours()

  if (hora >= 0 && hora <= 12) {
    return 'Bom dia'
  } else if (hora >= 13 && hora <= 18) {
    return 'Boa tarde'
  } else {
    return 'Boa noite'
  }
}

export const Exercicio1 = () => {
    return (
        <div className="w-screen h-screen bg-blue-400 text-6xl text-white flex flex-col justify-center items-center">
            <p>{ horaAtual }</p>
            <p>{saudacaoPorHora(new Date())}</p>
        </div>
    );
}