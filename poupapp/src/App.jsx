import { Aside } from './Components/Aside'
import { Container } from './Components/Container'
import { Main } from './Components/Main'
import { SearchInput } from './Components/SearchInput'
import { Typography } from './Components/Typography'
import { DailyBudget } from './Components/DailyBudget'
import { SavingsStatus } from './Components/SavingsStatus'
import Card from './Components/Card'
import style from './app.module.css'
import { TransactionsList } from './Components/TransactionsList'
function App() {
  return (
    <>
      <Container>
        <Aside>
        </Aside>
        <Main>
          <div className={style.container}>
            <SearchInput
              type='text'
              placeholder='Procure seu dinheiro...'
              id='SearchInput'
            >
            </SearchInput>
            <div>
              <Typography variant='h1'>
                Olá, Vini!
              </Typography>
              <Typography variant='body'>
                Veja como estão suas finanças hoje.
              </Typography>
            </div>
            <section className={style.grid}>
              <Card>
                <Card.Header>
                  Orçamento diário disponível:
                </Card.Header>
                <Card.Body>
                  <DailyBudget value={250.6} />
                </Card.Body>
              </Card>
              <Card>
                <Card.Header>
                  Progresso da meta financeira
                </Card.Header>
                <Card.Body>
                  <SavingsStatus percent={12} />
                </Card.Body>
              </Card>
              <Card>
                <Card.Header>
                  Movimentação financeira
                </Card.Header>
                <Card.Body>
                  <TransactionsList />
                </Card.Body>
              </Card>
              <Card>
                <Card.Header>
                  Minhas contas
                </Card.Header>
                <Card.Body>
                  <p>R$200</p>
                  <p>R$200</p>
                  <p>R$200</p>
                  <p>R$200</p>
                  <p>R$200</p>
                </Card.Body>
              </Card>
            </section>
          </div>
        </Main>
      </Container >
    </>
  )
}

export default App
