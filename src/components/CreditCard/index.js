import {useState} from 'react'
import {
  BgContainer,
  CardContainer,
  Heading,
  CreditContainer,
  CardNumber,
  Title,
  Name,
  InputField,
  InputContainer,
  InputTitle,
  Input,
} from './styledComponents'

const CreditCard = () => {
  const [cardName, setCardName] = useState('')
  const [name, setName] = useState('')

  const onChangeNumber = event => {
    setCardName(event.target.value)
  }

  const onChangeName = event => {
    setName(event.target.value)
  }
  return (
    <BgContainer>
      <CardContainer>
        <Heading>Credit Card</Heading>
        <CreditContainer data-testid ="creditCard" >
          <CardNumber>{cardName}</CardNumber>
          <Title>CardHolder Name</Title>
          <Name>{name}</Name>
        </CreditContainer>
      </CardContainer>
      <InputContainer>
        <InputField>
          <InputTitle>Payment Method</InputTitle>
          <Input
            placeholder="Card Number"
            onChange={onChangeNumber}
            value={cardName}
          />
          <Input
            placeholder="Cardholder Name"
            onChange={onChangeName}
            value={name}
          />
        </InputField>
      </InputContainer>
    </BgContainer>
  )
}

export default CreditCard
