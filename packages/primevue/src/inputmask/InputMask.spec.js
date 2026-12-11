import { mount } from '@vue/test-utils';
import InputMask from './InputMask.vue';

describe('InputMask.vue', () => {
    it('should exist', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: null,
                mask: '99-999999',
                placeholder: '99-999999'
            }
        });

        expect(wrapper.find('.p-inputmask.p-component').exists()).toBe(true);
        expect(wrapper.find('.p-inputmask.p-component').attributes().placeholder).toBe('99-999999');

        const event = { target: { value: '1' } };

        await wrapper.vm.onInput(event);

        expect(wrapper.emitted()['update:modelValue'][0]).toEqual(['1']);
    });

    it.each(['', null])('should not restore a stale unmasked value when modelValue is reset to %j', async (emptyValue) => {
        vi.useFakeTimers();

        const wrapper = mount(InputMask, {
            props: {
                modelValue: '12345',
                mask: '99-999',
                unmask: true
            }
        });

        try {
            const input = wrapper.get('input');

            expect(input.element.value).toBe('12-345');

            await wrapper.setProps({ modelValue: emptyValue });
            await vi.runAllTimersAsync();

            expect(input.element.value).toBe('');
            expect(wrapper.emitted('update:modelValue')).toBeUndefined();

            await input.setValue('67-890');

            expect(wrapper.emitted('update:modelValue')).toEqual([['67890']]);
        } finally {
            wrapper.unmount();
            vi.useRealTimers();
        }
    });

    it('keydown event', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: null,
                mask: '99/99/9999'
            }
        });

        const event = { target: { value: '1' } };

        await wrapper.vm.onKeyDown(event);

        expect(wrapper.emitted().keydown[0]).toEqual([event]);
    });
});
