import {h} from '@stencil/core';
import {newSpecPage} from '@stencil/core/testing';
import {VerdocsFieldDate} from './verdocs-field-date';

describe('verdocs-field-date', () => {
  it('renders without crashing', async () => {
    const page = await newSpecPage({
      components: [VerdocsFieldDate],
      html: '<verdocs-field-date></verdocs-field-date>',
    });
    expect(page.root).toBeTruthy();
  });

  it('flags a date outside the range its config allows', async () => {
    const render = (value: string, allowed: string) =>
      newSpecPage({
        components: [VerdocsFieldDate],
        template: () => <verdocs-field-date source="envelope" fieldname="start" field={{name: 'start', type: 'date', value, config: {type: 'date', allowed}} as any} />,
      });

    const early = await render('01/01/2020', 'future');
    expect(early.root.classList.contains('invalid')).toBe(true);
    expect(early.root.querySelector('.format-error')).toBeTruthy();

    const fine = await render('01/01/2020', 'past');
    expect(fine.root.classList.contains('invalid')).toBe(false);
    expect(fine.root.querySelector('.format-error')).toBeNull();
  });

  it('holds a date to limits relative to today', async () => {
    const render = (value: string, config: Record<string, unknown>) =>
      newSpecPage({
        components: [VerdocsFieldDate],
        template: () => <verdocs-field-date source="envelope" fieldname="start" field={{name: 'start', type: 'date', value, config: {type: 'date', ...config}} as any} />,
      });

    expect((await render('01/01/2000', {max: 'today-18y'})).root.classList.contains('invalid')).toBe(false);
    expect((await render('01/01/2000', {min: 'today-30d'})).root.classList.contains('invalid')).toBe(true);
  });

  it("shows a template default in the field's format, and a value it can't read as typed", async () => {
    const render = (source: string, field: Record<string, unknown>) =>
      newSpecPage({
        components: [VerdocsFieldDate],
        template: () => <verdocs-field-date source={source as any} fieldname="start" field={{name: 'start', type: 'date', ...field} as any} />,
      });

    const fromDefault = await render('template', {default: '2026-12-31', config: {type: 'date', format: 'MMMM d, yyyy'}});
    expect((fromDefault.root.querySelector('input') as HTMLInputElement).value).toEqual('December 31, 2026');

    const unreadable = await render('envelope', {value: '31/12/2026'});
    expect((unreadable.root.querySelector('input') as HTMLInputElement).value).toEqual('31/12/2026');
  });

  it('shows today in an empty read-only date that starts today, and never flags a read-only date', async () => {
    const render = (field: Record<string, unknown>) =>
      newSpecPage({
        components: [VerdocsFieldDate],
        template: () => <verdocs-field-date source="envelope" fieldname="start" field={{name: 'start', type: 'date', readonly: true, ...field} as any} />,
      });

    const today = new Date().toLocaleDateString('en-US', {month: '2-digit', day: '2-digit', year: 'numeric'});
    const pending = await render({config: {type: 'date', starts_today: true}});
    expect((pending.root.querySelector('input') as HTMLInputElement).value).toEqual(today);

    const locked = await render({value: '01/01/2020', config: {type: 'date', allowed: 'future', starts_today: true}});
    expect((locked.root.querySelector('input') as HTMLInputElement).value).toEqual('01/01/2020');
    expect(locked.root.classList.contains('invalid')).toBe(false);
    expect(locked.root.querySelector('.format-error')).toBeNull();
  });
});
