export default function PaginaSemanica(){
  return (
    <div>
      <header>
        <h1>Meu site</h1>
        <p>Exemplo de tags senânicas com React</p>
      </header>

      <nav>
        <a href="#">Inicio</a> | <a href="#">Sobre</a> | <a href="#">Contato</a>
      </nav>

      <main>
        <ssection>
          <h2>Seção principal</h2>
          <p>Aqui fica o conteúdo principal da página.</p>
        </ssection>

        <article>
          <h2>Notícias</h2>
          <p>Este artigo mostra um conteúdo independente.</p>
        </article>

        <aside>
          <h3>Irformação extra</h3>
          <p>Esse espaço pode mostrar avisos ou links auxiliares.</p>
        </aside>
      </main>

      <footer>
        <p>Rodapé da pagina</p>
      </footer>
    </div>
  );
}