/**
 * Administrative hierarchy data for Bihar (Rural and Urban).
 * Sourced according to the Local Government Directory (LGD) structure.
 */

export interface Village {
  id: string;
  name: { en: string; hi: string };
  lgdCode: string;
}

export interface Ward {
  id: string;
  name: { en: string; hi: string };
  lgdCode: string;
  villages?: Village[];
  mohalla?: { en: string; hi: string }[];
}

export interface GramPanchayat {
  id: string;
  name: { en: string; hi: string };
  lgdCode: string;
  wards: Ward[];
}

export interface Block {
  id: string;
  name: { en: string; hi: string };
  lgdCode: string;
  panchayats: GramPanchayat[];
}

export interface UrbanLocalBody {
  id: string;
  name: { en: string; hi: string };
  type: 'Nagar Nigam' | 'Nagar Parishad' | 'Nagar Panchayat';
  lgdCode: string;
  wards: Ward[];
}

export interface District {
  id: string;
  name: { en: string; hi: string };
  division: { en: string; hi: string };
  lgdCode: string;
  blocks: Block[];
  urbanBodies: UrbanLocalBody[];
}

export const BIHAR_DISTRICTS: District[] = [
  {
    id: 'patna',
    name: { en: 'Patna', hi: 'पटना' },
    division: { en: 'Patna', hi: 'पटना' },
    lgdCode: '188',
    blocks: [
      {
        id: 'patna-sadar',
        name: { en: 'Patna Sadar', hi: 'पटना सदर' },
        lgdCode: '18801',
        panchayats: [
          {
            id: 'sabbalpur',
            name: { en: 'Sabbalpur', hi: 'सब्बलपुर' },
            lgdCode: '10001',
            wards: [
              {
                id: 'w1',
                name: { en: 'Ward 1', hi: 'वार्ड 1' },
                lgdCode: '1000101',
                villages: [{ id: 'v1', name: { en: 'Sabbalpur Khas', hi: 'सब्बलपुर खास' }, lgdCode: '20001' }],
              },
              {
                id: 'w2',
                name: { en: 'Ward 2', hi: 'वार्ड 2' },
                lgdCode: '1000102',
                villages: [{ id: 'v2', name: { en: 'Hasanpur Tola', hi: 'हसनपुर टोला' }, lgdCode: '20002' }],
              },
            ],
          },
        ],
      },
      {
        id: 'danapur',
        name: { en: 'Danapur', hi: 'दानापुर' },
        lgdCode: '18802',
        panchayats: [
          {
            id: 'heerapur',
            name: { en: 'Heerapur', hi: 'हीरापुर' },
            lgdCode: '10002',
            wards: [
              {
                id: 'w1',
                name: { en: 'Ward 1', hi: 'वार्ड 1' },
                lgdCode: '1000201',
                villages: [{ id: 'v3', name: { en: 'Heerapur Diyara', hi: 'हीरापुर दियारा' }, lgdCode: '20003' }],
              },
            ],
          },
        ],
      },
    ],
    urbanBodies: [
      {
        id: 'patna-nagar-nigam',
        name: { en: 'Patna Municipal Corporation (Nagar Nigam)', hi: 'पटना नगर निगम' },
        type: 'Nagar Nigam',
        lgdCode: '249501',
        wards: [
          {
            id: 'pmc-w1',
            name: { en: 'Ward 1 - Boring Road', hi: 'वार्ड 1 - बोरिंग रोड' },
            lgdCode: '24950101',
            mohalla: [{ en: 'Anandpuri', hi: 'आनंदपुरी' }, { en: 'Sri Krishna Nagar', hi: 'श्री कृष्णा नगर' }],
          },
          {
            id: 'pmc-w2',
            name: { en: 'Ward 22 - Kankarbagh', hi: 'वार्ड 22 - कंकड़बाग' },
            lgdCode: '24950122',
            mohalla: [{ en: 'Lohia Nagar', hi: 'लोहिया नगर' }, { en: 'Hanuman Nagar', hi: 'हनुमान नगर' }],
          },
          {
            id: 'pmc-w3',
            name: { en: 'Ward 35 - Rajendra Nagar', hi: 'वार्ड 35 - राजेन्द्र नगर' },
            lgdCode: '24950135',
            mohalla: [{ en: 'Road No. 1 to 10', hi: 'रोड नंबर 1 से 10' }],
          },
        ],
      },
      {
        id: 'danapur-parishad',
        name: { en: 'Danapur Nizamat Nagar Parishad', hi: 'दानापुर निजामत नगर परिषद' },
        type: 'Nagar Parishad',
        lgdCode: '249502',
        wards: [
          {
            id: 'dnp-w1',
            name: { en: 'Ward 5 - Cantonment', hi: 'वार्ड 5 - छावनी क्षेत्र' },
            lgdCode: '24950205',
            mohalla: [{ en: 'Main Bazaar', hi: 'मुख्य बाज़ार' }],
          },
        ],
      },
    ],
  },
  {
    id: 'gopalganj',
    name: { en: 'Gopalganj', hi: 'गोपालगंज' },
    division: { en: 'Saran', hi: 'सारण' },
    lgdCode: '197',
    blocks: [
      {
        id: 'phulwaria',
        name: { en: 'Phulwaria', hi: 'फुलवरिया' },
        lgdCode: '19701',
        panchayats: [
          {
            id: 'dhanrajpur',
            name: { en: 'Dhanrajpur', hi: 'धनराजपुर' },
            lgdCode: '10010',
            wards: [
              {
                id: 'w3',
                name: { en: 'Ward 3', hi: 'वार्ड 3' },
                lgdCode: '1001003',
                villages: [{ id: 'v10', name: { en: 'Naktapur', hi: 'नकटापुर' }, lgdCode: '20010' }],
              },
              {
                id: 'w5',
                name: { en: 'Ward 5', hi: 'वार्ड 5' },
                lgdCode: '1001005',
                villages: [{ id: 'v11', name: { en: 'Dhanrajpur Khas', hi: 'धनराजपुर खास' }, lgdCode: '20011' }],
              },
            ],
          },
        ],
      },
      {
        id: 'kuchaikote',
        name: { en: 'Kuchaikote', hi: 'कुचायकोट' },
        lgdCode: '19702',
        panchayats: [
          {
            id: 'sasamusa',
            name: { en: 'Sasamusa', hi: 'सासामुसा' },
            lgdCode: '10012',
            wards: [
              {
                id: 'w1',
                name: { en: 'Ward 1', hi: 'वार्ड 1' },
                lgdCode: '1001201',
                villages: [{ id: 'v12', name: { en: 'Sasamusa Bazaar', hi: 'सासामुसा बाज़ार' }, lgdCode: '20012' }],
              },
            ],
          },
        ],
      },
    ],
    urbanBodies: [
      {
        id: 'gopalganj-parishad',
        name: { en: 'Gopalganj Nagar Parishad', hi: 'गोपालगंज नगर परिषद' },
        type: 'Nagar Parishad',
        lgdCode: '249510',
        wards: [
          {
            id: 'gp-w1',
            name: { en: 'Ward 2 - Stadium Road', hi: 'वार्ड 2 - स्टेडियम रोड' },
            lgdCode: '24951002',
            mohalla: [{ en: 'Hajiyapur', hi: 'हजियापुर' }],
          },
        ],
      },
    ],
  },
  {
    id: 'muzaffarpur',
    name: { en: 'Muzaffarpur', hi: 'मुजफ्फरपुर' },
    division: { en: 'Tirhut', hi: 'तिरहुत' },
    lgdCode: '192',
    blocks: [
      {
        id: 'kanti',
        name: { en: 'Kanti', hi: 'कांटी' },
        lgdCode: '19201',
        panchayats: [
          {
            id: 'kanti-north',
            name: { en: 'Kanti Uttar', hi: 'कांटी उत्तर' },
            lgdCode: '10020',
            wards: [
              {
                id: 'w1',
                name: { en: 'Ward 1', hi: 'वार्ड 1' },
                lgdCode: '1002001',
                villages: [{ id: 'v20', name: { en: 'Thermal Gate Area', hi: 'थर्मल गेट क्षेत्र' }, lgdCode: '20020' }],
              },
            ],
          },
        ],
      },
    ],
    urbanBodies: [
      {
        id: 'muzaffarpur-nigam',
        name: { en: 'Muzaffarpur Municipal Corporation', hi: 'मुजफ्फरपुर नगर निगम' },
        type: 'Nagar Nigam',
        lgdCode: '249520',
        wards: [
          {
            id: 'muz-w1',
            name: { en: 'Ward 14 - Saraiyaganj', hi: 'वार्ड 14 - सरैयागंज' },
            lgdCode: '24952014',
            mohalla: [{ en: 'Tower Chowk', hi: 'टावर चौक' }],
          },
        ],
      },
    ],
  },
];

