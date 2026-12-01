import api from './axios.js'

export const postNarudzba = async (narudzba) => {
  try {
    const response = await api.post('/narudzbe', narudzba)
    return response.data
  } catch (error) {
    console.error('Greška pri slanju narudžbe:', error)
    throw error
  }
}
