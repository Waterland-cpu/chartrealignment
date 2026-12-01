/**
 * ============================================================
 *  儀器設定檔：日後只需要修改這個檔案
 * ============================================================
 *  - 每個 category 是內圈的一個區塊（例如 handpiece）
 *  - 每個 code 是外圈的一個區塊（例如 A17）
 *  - 內圈大小 = 該分類底下所有 code 的 value 加總（自動計算）
 *  - code 會自動沿用分類的顏色，也可以在 code 裡另外指定 color
 *
 *  code 欄位：
 *    id          外圈上顯示的名稱（同一份設定檔內不可重複）
 *    value       區塊大小（例如發生次數）
 *    errors      這個區塊包含的錯誤碼清單（每筆一行）
 *    explanation 原因說明
 *    action      處理方式
 * ============================================================
 */
const CHART_CONFIG = {
  title: 'Miradry clinical error code',
  centerImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYu0stNPnmxSwml-ksC9uxTRDx22HPcvC8hw&s',

  categories: [
    {
      name: 'handpiece',
      color: '#FF5733',
      description: '這是 handpiece 的詳細資訊。',
      codes: [
        {
          id: 'A17', value: 10,
          errors: ['A17: APP_SELFTEST'],
          explanation: 'Power-On Self-Test failure error.',
          action: 'Take Handpiece out of the holster and shake it at various angles to dislodge any air bubbles.'
        },
        {
          id: 'A16.26', value: 10,
          errors: ['A16: APPLICATOR_TA_OVERTEMP', 'A26: APP_TA_TC_FAULT'],
          explanation: 'High treatment temperatures. A16 with A26 likely indicates a failure of the cooling plate.',
          action: 'Handpiece probably needs to be replaced.'
        },
        {
          id: 'A02', value: 7,
          errors: ['A02: APPLICATOR_CRADLED_DURING_TREATMENT'],
          explanation: 'Handpiece removed from holster during POST.',
          action: 'Place the Handpiece in the holstered down position until the POST is completed.'
        },
        {
          id: 'A01.19', value: 8,
          errors: ['A01: APPLICATOR_DISCONNECTED', 'A19: APPLICATOR_COMM_TIMEOUT'],
          explanation: 'Handpiece disconnected / communication error.',
          action: 'Check for noisy electrical equipment in room or building e.g. lasers. It may be necessary to restart the system.'
        }
      ]
    },

    {
      name: 'cooling system',
      color: '#36A2EB',
      description: '這是 cooling system 的詳細資訊。',
      codes: [
        {
          id: 'W03', value: 11,
          errors: ['W03: WATER_FLOW_RATE_LOW'],
          explanation: 'Air in the cooling system.',
          action: 'Power off system and replace Handpiece with priming connector and run auto-prime.'
        },
        {
          id: 'W04.05.07.09', value: 11,
          errors: [
            'W04: WATER_FLOW_RATE_HIGH',
            'W05: TEC_HOTSIDE_TEMP',
            'W07: WATER_FLOW_SENSOR_ISR_FAULT',
            'W09: WATER_TEMP_TOO_LOW'
          ],
          explanation: 'Air in the cooling system.',
          action: 'Collect data to review water system.'
        },
        {
          id: 'W01', value: 13,
          errors: ['W01: WATER_LEVEL_LOW'],
          explanation: 'Insufficient DI water.',
          action: 'Add deionized water until level is well above water filter.'
        }
      ]
    },

    {
      name: 'biotip',
      color: '#FFCE56',
      description: '這是 biotip 的詳細資訊。',
      codes: [
        {
          id: 'A05-44~47', value: 7,
          errors: ['A05-44~47: APPLICATOR_REPORTS_ERROR'],
          explanation: 'bioTip latching issue.',
          action: 'Remove bioTip, rotate 180°, and reattach using firm, even pressure.'
        },
        {
          id: 'A24.25', value: 6,
          errors: ['A24: BIOTIP_ID_UNEXPECTED_REMOVAL', 'A25: BIOTIP_WRITE_VERIFY_FAILED'],
          explanation: 'bioTip attachment issue.',
          action: 'Remove bioTip, rotate 180°. If error persists, replace with a new bioTip.'
        },
        {
          id: 'A23', value: 6,
          errors: ['A23: APPLICATOR_TA_UNDERTEMP'],
          explanation: 'Skin contact with cooling plate lost during delivery.',
          action: 'Remove bioTip (using Gear Menu), rotate 180°.'
        },
        {
          id: 'A22', value: 6,
          errors: ['A22: APP_LATCH_ANGLE'],
          explanation: 'bioTip latching issue.',
          action: 'Remove bioTip, rotate 180°, and reattach using firm, even pressure.'
        }
      ]
    },

    {
      name: 'vacuum',
      color: '#D2691E',
      description: '這是 vacuum 的詳細資訊。',
      codes: [
        {
          id: 'V03.04.06', value: 6,
          errors: ['V03: PATIENT_PRESSURE_HIGH', 'V04: TC_REPEATED_VACUUM_LOSS', 'V06: PRESSURE_MISMATCH'],
          explanation: 'Vacuum related error conditions.',
          action: 'Check to verify the “skirt” on the bioTip is making complete contact with skin (no gaps). If error persists, use a new bioTip.'
        },
        {
          id: 'V01.02', value: 7,
          errors: ['V01: RESERVOIR_PRESSURE_LOW', 'V02: RESERVOIR_PRESSURE_HIGH'],
          explanation: 'Vacuum system related issue.',
          action: 'Collect data to review vacuum system.'
        },
        {
          id: 'P03', value: 7,
          errors: ['P03: VACUUM_PUMP_FAULT'],
          explanation: 'Vacuum pump over current.',
          action: 'Contact Miramar Labs for P03 evaluation instructions.'
        }
      ]
    },

    {
      name: 'console',
      color: '#9966FF',
      description: '這是 console 的詳細資訊。',
      codes: [
        {
          id: 'W06', value: 5,
          errors: ['W06: WATER_TEMP_TOO_HIGH'],
          explanation: 'Room temperature is too warm / Air intake is blocked.',
          action: 'DO NOT TURN OFF THE SYSTEM! Bring room temperature down or open door and place fan in doorway / Remove external air filter.'
        }
      ]
    },

    {
      name: 'lubricant',
      color: '#FF9F40',
      description: '這是 lubricant 的詳細資訊。',
      codes: [
        {
          id: 'A08.09.14', value: 5,
          errors: ['A08.09.14: 這是一組有趣的數據'],   // TODO: 換成正式的錯誤碼名稱
          explanation: 'Potential poor acquisition/contact with patient or detector failure or microwave chain failure.',
          action: 'Ensure correct lubricant is getting used.'
        }
      ]
    },

    {
      name: 'USB',
      color: '#66FF99',
      description: '這是 USB 的詳細資訊。',
      codes: [
        {
          id: 'Fxx', value: 5,
          errors: [
            'F00: FILESYSTEM_NOT_AVAILABLE',
            'F01: FILESYSTEM_OPEN',
            'F02: FILESYSTEM_WRITE',
            'F03: FILESYSTEM_ERROR',
            'F04: THUMBDRIVE_FAULT',
            'F05: THUMBDRIVE_ALMOST_FULL',
            'F06: THUMBDRIVE_NOT_INSTALLED'
          ],
          explanation: 'Internal USB drive issue.',
          action: 'Potential USB drive replacement.'
        }
      ]
    }
  ]
};
