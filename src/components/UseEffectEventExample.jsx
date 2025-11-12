import { useState, useEffect, useEffectEvent } from 'react'

// Simulação de uma conexão de chat
function createConnection(serverUrl, roomId) {
  let connected = false
  
  return {
    connect() {
      setTimeout(() => {
        connected = true
        if (this.onConnected) {
          this.onConnected()
        }
      }, 1000)
    },
    disconnect() {
      connected = false
    },
    on(event, callback) {
      if (event === 'connected') {
        this.onConnected = callback
      }
    }
  }
}

// Simulação de notificação
function showNotification(message, theme) {
  console.log(`[${theme.toUpperCase()}] ${message}`)
  // Em uma aplicação real, isso mostraria uma notificação na UI
}

// Versão ANTES (com problema)
function ChatRoomBefore({ roomId, theme }) {
  const [connectionStatus, setConnectionStatus] = useState('Desconectado')

  useEffect(() => {
    const connection = createConnection('wss://server.com', roomId)
    
    connection.on('connected', () => {
      showNotification('Conectado!', theme)
      setConnectionStatus('Conectado')
    })
    
    connection.connect()
    
    return () => {
      connection.disconnect()
      setConnectionStatus('Desconectado')
    }
  }, [roomId, theme]) // ⚠️ theme causa reconexão desnecessária!

  return (
    <div style={{ padding: '1rem', background: '#fff3cd', borderRadius: '8px', border: '2px solid #ffc107' }}>
      <h3>Versão ANTES (com problema)</h3>
      <p><strong>Status:</strong> {connectionStatus}</p>
      <p><strong>Room ID:</strong> {roomId}</p>
      <p><strong>Tema:</strong> {theme}</p>
      <p style={{ fontSize: '0.85rem', color: '#856404', marginTop: '0.5rem' }}>
        ⚠️ Mudar o tema causa reconexão!
      </p>
    </div>
  )
}

// Versão DEPOIS (com useEffectEvent)
function ChatRoomAfter({ roomId, theme }) {
  const [connectionStatus, setConnectionStatus] = useState('Desconectado')

  // useEffectEvent separa a lógica de "evento" do Effect
  const onConnected = useEffectEvent(() => {
    showNotification('Conectado!', theme)
    setConnectionStatus('Conectado')
  })

  useEffect(() => {
    const connection = createConnection('wss://server.com', roomId)
    
    connection.on('connected', () => {
      onConnected() // Usa o Effect Event
    })
    
    connection.connect()
    
    return () => {
      connection.disconnect()
      setConnectionStatus('Desconectado')
    }
  }, [roomId]) // ✅ Apenas roomId como dependência

  return (
    <div style={{ padding: '1rem', background: '#e8f5e9', borderRadius: '8px', border: '2px solid #4caf50' }}>
      <h3>Versão DEPOIS (com useEffectEvent)</h3>
      <p><strong>Status:</strong> {connectionStatus}</p>
      <p><strong>Room ID:</strong> {roomId}</p>
      <p><strong>Tema:</strong> {theme}</p>
      <p style={{ fontSize: '0.85rem', color: '#2e7d32', marginTop: '0.5rem' }}>
        ✅ Mudar o tema NÃO causa reconexão!
      </p>
    </div>
  )
}

function UseEffectEventExample() {
  const [roomId, setRoomId] = useState('general')
  const [theme, setTheme] = useState('dark')
  const [showBefore, setShowBefore] = useState(true)

  return (
    <div className="example-container">
      <h2>Exemplo 2: useEffectEvent Hook</h2>
      <p>
        O hook <code>useEffectEvent</code> resolve um problema comum ao usar <code>useEffect</code> 
        com funções que são chamadas como "eventos" de sistemas externos.
      </p>

      <div className="explanation">
        <h4>O Problema que Resolve:</h4>
        <p>
          Quando você tem um <code>useEffect</code> que notifica o código da aplicação sobre 
          "eventos" de um sistema externo (como uma conexão de chat), qualquer valor usado dentro 
          desse evento precisa estar nas dependências do Effect. Isso pode causar reconexões 
          desnecessárias quando você muda valores que não deveriam afetar a conexão (como o tema).
        </p>
      </div>

      <div className="demo-section">
        <h3>Controles</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Room ID:
            </label>
            <select
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            >
              <option value="general">General</option>
              <option value="react">React</option>
              <option value="javascript">JavaScript</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Tema:
            </label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
              <option value="auto">Auto</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button
              onClick={() => setShowBefore(!showBefore)}
              style={{
                padding: '0.5rem 1rem',
                background: showBefore ? '#ffc107' : '#4caf50',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              {showBefore ? 'Ver Solução' : 'Ver Problema'}
            </button>
          </div>
        </div>

        {showBefore ? (
          <ChatRoomBefore roomId={roomId} theme={theme} />
        ) : (
          <ChatRoomAfter roomId={roomId} theme={theme} />
        )}

        <div className="code-block" style={{ marginTop: '1.5rem' }}>
{`// ❌ ANTES - Problema
function ChatRoom({ roomId, theme }) {
  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.on('connected', () => {
      showNotification('Connected!', theme); // theme usado aqui
    });
    connection.connect();
    return () => connection.disconnect();
  }, [roomId, theme]); // ⚠️ theme causa reconexão!
}

// ✅ DEPOIS - Solução
function ChatRoom({ roomId, theme }) {
  const onConnected = useEffectEvent(() => {
    showNotification('Connected!', theme); // theme usado aqui
  });

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.on('connected', () => {
      onConnected(); // Effect Event sempre vê o theme mais recente
    });
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]); // ✅ Apenas roomId como dependência
}`}
        </div>

        <div className="explanation" style={{ marginTop: '1.5rem' }}>
          <h4>Como useEffectEvent Resolve o Problema:</h4>
          <ul style={{ marginLeft: '1.5rem', color: '#856404' }}>
            <li>
              <strong>Separação de responsabilidades:</strong> O "evento" (onConnected) é separado 
              do Effect que o emite, permitindo que o Effect tenha apenas as dependências relacionadas 
              à sua lógica (roomId).
            </li>
            <li>
              <strong>Sempre vê os valores mais recentes:</strong> Similar a eventos DOM, 
              Effect Events sempre "veem" as props e state mais recentes, mesmo sem estar nas 
              dependências.
            </li>
            <li>
              <strong>Sem desabilitar o linter:</strong> Você não precisa desabilitar regras do 
              ESLint ou excluir dependências manualmente, o que pode levar a bugs.
            </li>
            <li>
              <strong>Type-safe:</strong> O linter verifica que Effect Events não devem estar 
              no array de dependências e que só podem ser declarados no mesmo componente/Hook.
            </li>
          </ul>
        </div>

        <div className="explanation" style={{ marginTop: '1rem', background: '#e3f2fd', borderColor: '#2196f3' }}>
          <h4 style={{ color: '#1565c0' }}>Quando Usar useEffectEvent:</h4>
          <p style={{ color: '#1565c0' }}>
            Use <code>useEffectEvent</code> para funções que são conceitualmente "eventos" que 
            acontecem de serem disparados de um Effect ao invés de um evento de usuário. 
            <strong> Não use apenas para silenciar erros do linter</strong> - isso pode levar a bugs. 
            Use apenas quando a função realmente representa um "evento" que deve sempre ver os 
            valores mais recentes.
          </p>
        </div>
      </div>
    </div>
  )
}

export default UseEffectEventExample









