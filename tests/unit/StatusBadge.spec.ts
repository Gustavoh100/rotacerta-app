import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { IonBadge } from '@ionic/vue'
import StatusBadge from '@/components/StatusBadge.vue'

describe('StatusBadge', () => {
  it('mostra o texto do status', () => {
    const wrapper = mount(StatusBadge, { props: { status: 'em rota' } })
    expect(wrapper.text()).toContain('em rota')
  })

  it('usa a cor success para pedido entregue', () => {
    const wrapper = mount(StatusBadge, { props: { status: 'entregue' } })
    expect(wrapper.findComponent(IonBadge).props('color')).toBe('success')
  })
})
