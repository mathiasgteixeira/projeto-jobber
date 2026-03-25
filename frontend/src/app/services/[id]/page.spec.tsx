import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ServicesDetail from './page'
import { mockServices } from '../mocks'
import { servicesApi } from '@/features/services'
import {
  REMOTE_TEXT,
  NO_LOCATION_TEXT,
  NO_CANDIDATES_MESSAGE
} from './constants'

const mockBack = jest.fn()
const mockPush = jest.fn()

jest.mock('next/navigation', () => ({
  useParams: () => ({ id: '1' }),
  useRouter: () => ({ push: mockPush, back: mockBack })
}))

jest.mock('@/features/services/api', () => ({
  ...jest.requireActual('@/features/services/api'),
  servicesApi: {
    getServiceById: jest.fn()
  }
}))

const mockUser = {
  id: 'creator-1',
  name: '',
  email: '',
  cpf: '',
  phone: '',
  birthDate: ''
}
jest.mock('@/features/auth', () => ({
  useAuthContext: () => ({ user: mockUser })
}))

describe('ServicesDetail', () => {
  beforeEach(() => {
    mockBack.mockClear()
    ;(servicesApi.getServiceById as jest.Mock).mockResolvedValue(
      mockServices[0]
    )
  })

  const renderComp = () => render(<ServicesDetail />)

  describe('back button', () => {
    it('should render back button', async () => {
      renderComp()
      const backButton = await screen.findByRole('button', {
        name: /voltar/i
      })
      expect(backButton).toBeInTheDocument()
    })

    it('should call router.push when back button is clicked', async () => {
      const user = userEvent.setup()
      renderComp()
      const backButton = await screen.findByRole('button', {
        name: /voltar/i
      })
      await user.click(backButton)
      expect(mockBack).toHaveBeenCalledTimes(1)
    })
  })

  describe('service details', () => {
    it('should render service title', async () => {
      renderComp()
      expect(
        await screen.findByRole('heading', {
          name: /desenvolvimento de landing page responsiva/i
        })
      ).toBeInTheDocument()
    })

    it('should render category badge with typeService label', async () => {
      renderComp()
      expect(
        await screen.findByText('Desenvolvimento de Software')
      ).toBeInTheDocument()
    })

    it('should render status badge (Aberto for OPEN)', async () => {
      renderComp()
      expect(await screen.findByText('Aberto')).toBeInTheDocument()
    })

    it('should render published date with label Publicado', async () => {
      renderComp()
      expect(await screen.findByText(/Publicação:/i)).toBeInTheDocument()
    })

    it('should render description when service has description', async () => {
      const serviceWithDescription = {
        ...mockServices[0],
        description: 'Criação de site responsivo com React e Next.js'
      }
      ;(servicesApi.getServiceById as jest.Mock).mockResolvedValue(
        serviceWithDescription
      )
      renderComp()
      const description = await screen.findByText(
        /criação de site responsivo com react e next\.js/i
      )
      expect(description).toBeInTheDocument()
    })
  })

  describe('deadline', () => {
    it('should render Prazo with formatted deadline when endDate exists', async () => {
      renderComp()
      expect(await screen.findByText(/Prazo:/i)).toBeInTheDocument()
    })

    it('should render "Sem prazo definido" when service has no endDate', async () => {
      const serviceWithoutDeadline = {
        ...mockServices[0],
        endDate: null
      }
      ;(servicesApi.getServiceById as jest.Mock).mockResolvedValue(
        serviceWithoutDeadline
      )
      renderComp()
      expect(await screen.findByText(/sem prazo definido/i)).toBeInTheDocument()
    })
  })

  describe('address', () => {
    it('should render fallback location when service has no address and is not remote', async () => {
      const serviceWithoutAddress = {
        ...mockServices[0],
        isRemote: false,
        address: null
      }
      ;(servicesApi.getServiceById as jest.Mock).mockResolvedValue(
        serviceWithoutAddress
      )
      renderComp()
      expect(await screen.findByText(NO_LOCATION_TEXT)).toBeInTheDocument()
    })

    it('should render Remoto when service is remote, even with address', async () => {
      const remoteServiceWithAddress = {
        ...mockServices[0],
        isRemote: true,
        address: {
          id: 'addr-1',
          country: 'Brasil',
          cep: '69000-000',
          number: 100,
          publicPlace: 'Rua Exemplo',
          complement: null,
          district: 'Centro',
          city: 'Manaus',
          state: 'AM'
        }
      }
      ;(servicesApi.getServiceById as jest.Mock).mockResolvedValue(
        remoteServiceWithAddress
      )
      renderComp()
      expect(await screen.findByText(REMOTE_TEXT)).toBeInTheDocument()
      expect(screen.queryByText('Manaus')).not.toBeInTheDocument()
    })

    it('should render city and state when service has address', async () => {
      const serviceWithAddress = {
        ...mockServices[0],
        address: {
          id: 'addr-1',
          country: 'Brasil',
          cep: '69000-000',
          number: 100,
          publicPlace: 'Rua Exemplo',
          complement: null,
          district: 'Centro',
          city: 'Manaus',
          state: 'AM'
        }
      }
      ;(servicesApi.getServiceById as jest.Mock).mockResolvedValue(
        serviceWithAddress
      )
      renderComp()
      expect(await screen.findByText('Manaus - AM')).toBeInTheDocument()
    })
  })

  describe('when getServiceById fails', () => {
    it('should render error state', async () => {
      ;(servicesApi.getServiceById as jest.Mock).mockRejectedValue(
        new Error('Serviço não encontrado')
      )
      renderComp()
      expect(
        await screen.findByText(/Error: Serviço não encontrado/i)
      ).toBeInTheDocument()
    })
  })

  describe('section owner', () => {
    it('should render no candidates message when service has no candidatures (owner view)', async () => {
      const serviceWithNoCandidatures = {
        ...mockServices[0],
        candidatures: []
      }
      ;(servicesApi.getServiceById as jest.Mock).mockResolvedValue(
        serviceWithNoCandidatures
      )
      renderComp()
      expect(await screen.findByText(NO_CANDIDATES_MESSAGE)).toBeInTheDocument()
    })
  })
})
