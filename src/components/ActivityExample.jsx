import { useState } from 'react'
import { Activity } from 'react'

function Page() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: '1rem', background: '#e3f2fd', borderRadius: '8px' }}>
      <h3>Página Renderizada</h3>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrementar
      </button>
      <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
        Esta página está sendo renderizada mesmo quando está oculta!
      </p>
    </div>
  )
}

function ActivityExample() {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="example-container">
      <h2>Exemplo 1: Activity Component</h2>
      <p>
        O componente <code>&lt;Activity&gt;</code> permite quebrar sua aplicação em "atividades" 
        que podem ser controladas e priorizadas. Ele é uma alternativa ao renderização condicional.
      </p>

      <div className="explanation">
        <h4>Como funciona:</h4>
        <p>
          Quando o modo é <code>hidden</code>, os filhos são ocultados, os efeitos são desmontados, 
          e todas as atualizações são adiadas até que o React não tenha mais nada para trabalhar. 
          Quando é <code>visible</code>, os filhos são mostrados, os efeitos são montados, 
          e as atualizações são processadas normalmente.
        </p>
      </div>

      <div className="demo-section">
        <h3>Demonstração</h3>
        <button
          onClick={() => setIsVisible(!isVisible)}
          style={{
            padding: '0.75rem 1.5rem',
            background: isVisible ? '#f44336' : '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold',
            marginBottom: '1rem'
          }}
        >
          {isVisible ? 'Ocultar' : 'Mostrar'} Página
        </button>

        <Activity mode={isVisible ? 'visible' : 'hidden'}>
          <Page />
        </Activity>

        <div className="code-block">
{`// Antes (renderização condicional)
{isVisible && <Page />}

// Depois (com Activity)
<Activity mode={isVisible ? 'visible' : 'hidden'}>
  <Page />
</Activity>`}
        </div>

        <div className="explanation" style={{ marginTop: '1rem' }}>
          <h4>Vantagens:</h4>
          <ul style={{ marginLeft: '1.5rem', color: '#856404' }}>
            <li>Permite pré-renderizar partes ocultas da aplicação</li>
            <li>Não impacta a performance do que está visível na tela</li>
            <li>Útil para pré-carregar dados, CSS e imagens em background</li>
            <li>Mantém o estado ao navegar de volta (ex: campos de input)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ActivityExample

