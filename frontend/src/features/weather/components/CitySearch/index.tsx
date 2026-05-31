/**
 * CitySearch
 *
 * Debounced AutoComplete that queries the Open-Meteo geocoding API and
 * lets the user pick a city. Fires onSelect with the full City object.
 *
 * @props onSelect      Called when the user picks a city from the dropdown
 * @props initialLabel  Pre-fills the input with a previously selected city name
 */

// packages
import type { FC } from 'react'
import { useState } from 'react'
import { AutoComplete, ConfigProvider, theme } from 'antd'
import { SearchOutlined } from '@ant-design/icons'

// local
import { COLORS } from '@/constants'

// same folder
import { useGeocoding } from '../../hooks/useGeocoding'
import type { City } from '../../types'
import { Wrapper, SearchLabel } from './styled'

type CityOption = {
  value: string
  label: string
  city: City
}

type Props = {
  onSelect: (city: City) => void
  initialLabel?: string
}

const CitySearch: FC<Props> = ({ onSelect, initialLabel = '' }) => {
  const [input, setInput] = useState(initialLabel)
  const { data, isFetching } = useGeocoding(input)

  const options: CityOption[] = (data?.results ?? []).map((city) => ({
    value: String(city.id),
    label: [city.name, city.admin1, city.country].filter(Boolean).join(', '),
    city,
  }))

  const handleSelect = (_: string, option: CityOption) => {
    setInput(option.label)
    onSelect(option.city)
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorBgContainer:    COLORS.glass.bg,
          colorBorder:         COLORS.glass.borderInput,
          colorText:           COLORS.text.primary,
          colorTextPlaceholder: COLORS.text.placeholder,
          borderRadius:        12,
        },
        components: {
          Select: {
            optionActiveBg:   'rgba(99,102,241,0.15)',
            optionSelectedBg: 'rgba(99,102,241,0.25)',
          },
        },
      }}
    >
      <Wrapper>
        <SearchLabel>Search for a city</SearchLabel>
        <AutoComplete
          style={{ width: '100%' }}
          options={options}
          value={input}
          onSearch={setInput}
          onSelect={handleSelect}
          notFoundContent={
            input.length >= 2 && !isFetching ? 'No cities found' : null
          }
          allowClear
          onClear={() => setInput('')}
        >
          <AutoComplete.Option value="">
            <SearchOutlined style={{ marginRight: 8, color: COLORS.text.dim }} />
          </AutoComplete.Option>
        </AutoComplete>
      </Wrapper>
    </ConfigProvider>
  )
}

export default CitySearch
