import { Event } from './types';

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Neon Pulse Festival',
    category: 'Music',
    tags: ['Underground'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXJ_4ixN4i7iMRgOGnTIFYrcNvrlq88u22KtyRdT8x9ZsVx8Lup5_o1X-j0rkhlc7bsrn2Kh3p9sukqKmP6o1WzHd1WfEJmY9yaLMaVFEV3kxfAIuJMcxWFXYabeCoO3dhCtswUEEO9FTUCYEMVHJS4DbCgjeHvY2uh4BOsbjLxOqERn0wpDBmM0jbFdyut7XJZkniw6cZCIH1EiRgRXjvF9S4hm2F7kKlnYufJ72yILC55y4RnH9fZNwkTDkwzEFwT49MxCCCtN_d',
    date: 'Friday, Oct 27, 2024',
    time: '22:00 - Late',
    location: 'Fabric London',
    address: '77A Charterhouse St, London EC1M 6HJ',
    description: 'Step into a world where light and sound collide. "Neon Pulse" is a curated electronic journey featuring a lineup of world-class DJs and immersive AV installations that blur the line between performance and art.',
    price: '£45.00',
    isLive: true,
    isTrending: true,
    lineup: [
      { name: 'CYBERIA', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-ttfJyY3JVQYCkOEvG4uTbSd4YoD7eYhWGOoInAxjG0TE5pDWB2VxJRAlGiIcTDcbcCvvtrz-EXmSnONhYZxsNyMBYta5qBwX_xy1_91CQV2kDpQxBY7NhWtEBSHNpG73Dq8wEOnrdTnYbdCOFRfXTz4plHpo6H1iGJqpEBI8raqMBROsClgzMHMKv6YiUvfxuMjF7g2_1kXSYSVB0h6WXM7j2ADxbsRdc2oSaOzJr4_Ln8R-u8e9MyZojCBMkRXossNJXpTX7Ubi' },
      { name: 'VALERIA FLUX', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLXUxUdBhUE_qlc4JAambF0m9uAPpkPY6QK2X29XSgugi6UabgIXnrMT90a8Lq0u2XeP3pdwTEVC8ikNk0LjhaWgBeBssNILTPZj9RwpnV4uuSRbzLaWCnodRyklKaNM5tgUNWZv5QNSif_ueMllXUqvQN3tifFXlJa-k9YbvXbrAg_pU0fcBNl9mkjyle61mqlLbm3xD0FmVKczQukM-iicj_YyG5MbU18XrI0jgLu4kjPAOK8dOPp2qOxU1HOIL2KcFMafUFAd5X' },
      { name: 'ODYSSEY', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4gps3uJUFwB8_mcZJOcvZ6PqoMJ6C6G2r7xSNMtsMjbmIlpJ5mSsMMhswUzPky9wm7gN_fAXhO7lXKsgI8k3hUA1yzMA6wXCgmkOqeQf3GukM4wK5Wp4JKb2R19kjCh_Zvi-k7Ilpjr-wfaXH1Zls5LuE72zcEP94C8tV_28EliAu1jeGEXJFxYsviJOn109VStWkNCddVvmhUx0CFbfyiIStcZyKP8ricRqhYB9eEFRxj6ZAEWSHf-shqkf95e_J0o4HutEQy5br' }
    ]
  },
  {
    id: '2',
    title: 'Midnight Mixology',
    category: 'Food',
    tags: ['FOOD & DRINK'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7GSrqb1ZcNEJBnbxJ0iwlG7cPUjZSWSEDQMg8LYXAQv8WZj6ot_ZdvlesfVlvOX5_ATpLjNily7aErjGR3Ot_TmsaquUTEHB-T3HHWNg2BYTGcraJWqCT9XBBeyiKwnX16I50KHv4Uh3dz6cDcarRxgWv_V92Q1JFdKk6n6nkpjer4qpsUt2wA15vRigOAFbCvFJYKKSiehfH_K6ktHFUixBrIo5goHSY3kJCsRw5-LcbnJJ9yuhatXPYbS5FIcXjBalfsZzjS3dC',
    date: 'Tonight',
    time: '19:30',
    location: 'SOHO, London',
    address: 'Soho Square, London W1D 3QU',
    description: 'Artisanal cocktail with floral garnish being poured in a dimly lit, high-end speakeasy bar environment.',
    price: '£25.00'
  },
  {
    id: '3',
    title: 'Digital Dreamscapes',
    category: 'Art',
    tags: ['EXHIBITION'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoSUDKaJdeQQJTktQHYB0pHWPSos_KBcv9QdtZXugubUuEyHK7gL_EdiPr-cKq3Eo-l2VnD41bsL3MjMpRtTTTxvFjueFm7vVQlz78_JxDpSvFadEHIokKadqGuH01uL4cX5cob2wx2B-3WfG4Im8JcWFo64Y1MDQ0svLA7tWzAEhcTZU_UScQJ8_hR_JOvegfVKXRXWpGadph0R66K5m9Ut6CjRQY2QEEYuzzpRgvJA1L7uQFJQKb_qwkYe7jptp-WD1hTc2CSmG9',
    date: 'Daily',
    time: '10:00 - 18:00',
    location: 'Tate Modern',
    address: 'Bankside, London SE1 9TG',
    description: 'Exhibition of abstract modern art in a bright minimalist gallery with focused spotlights and polished concrete floor.',
    price: 'Free'
  },
  {
    id: '4',
    title: 'Jazz in the Park',
    category: 'Music',
    tags: ['Live'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA95Q-C2f_31zdpjlCVH_NG9ej-YwU45ZSSQUoyAgq-eur_UaSl_FD5kPX7TgEBGVCsa4PBA5rdStfuyP2LwqwEEK6SOLuAphU_rswYW9xNKQOm4JiUMWsdDJXPFbB0bL9XocW1Xumrnt4BoVBfrI-n1Gx84QThk9RF84-slio7UyJx_9ewljOdOMiaGuyZKywEUGn6WlhTl1A4xjPXUFi8q--nReo_vLyw9M_zPqPL1VcwY-VKHo1XurSsTRlBSMOUUxNJ9N2BtsFm',
    date: 'Tomorrow',
    time: '14:00',
    location: 'Greenwich',
    address: 'Greenwich Park, London SE10 8QY',
    description: 'Close up of jazz musicians hands on a saxophone and double bass in a moody, smoke-filled club.',
    price: '£15.00'
  },
  {
    id: '5',
    title: 'Future of AI Summit',
    category: 'Tech',
    tags: ['Conference'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKpTVugn7jGhjW_V4pZzht7JCFUzF6F39YC11w6Bnx0_o-Uczhr0WK6kx5LVvSEIxWY89BF8_rM0CTbc5mqUN983v_kgdatTWmmQBK5dAn6cutzeFXSZv4UveVGOxtPLd4IMr_CJbbVjGDVIMk7fHsBo8ALqf_Mrxauxnyha7K5upOdev-KIduNVOaF-xGzzbYJDkEZc3s6Lb-rWJLLwZaUjhmXXZvs1PiqQuFOYYLD9gst_Qa5X36WplG7kUVnL_tiON6QqTOlUXB',
    date: 'Wed, Oct 25',
    time: '09:00',
    location: 'Barbican',
    address: 'Silk St, London EC2Y 8DS',
    description: 'Tech conference workshop with participants engaged around laptop and colorful sticky notes in a modern open space office.',
    price: '£120.00'
  }
];
