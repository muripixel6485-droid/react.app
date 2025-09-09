import './App.css'

function App() {
  
  const nome = ["Pietro", "Vitor", "Guilherme"]
  const num = 5
  let tabuada = []
  for(let i = 1; i <= 10; i++){
    tabuada.push(<p>{num} X {i} = {num * i}</p>)
  }

  return (    
      <div>
       {nomes.map(nome => <h1>Olá {nome}</h1>)}

       

      </div>   
  )
}

export default App
