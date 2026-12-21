export const productGuidance = {
  'pcc-panel': {
    faqs: [
      { question: 'What is the purpose of a PCC panel?', answer: 'A power control centre distributes incoming electrical power to outgoing feeders. Its protection, busbars and feeder arrangement depend on the supply and connected loads.' },
      { question: 'What should I share for a PCC panel enquiry?', answer: 'Share the supply voltage and frequency, incoming and outgoing feeder requirements, load schedule, available fault level, installation conditions and any required drawings or standards.' },
    ],
    related: [{ label: 'Motor control centre panels', to: '/products/lv-switchboards/mcc-panel' }, { label: 'Power and distribution applications', to: '/projects?industry=power' }],
  },
  'mcc-panel': {
    faqs: [
      { question: 'How does an MCC differ from a PCC?', answer: 'A motor control centre groups motor starters, protection and controls; a power control centre focuses on distributing incoming power to outgoing feeders. An installation may use both.' },
      { question: 'What information is useful for an MCC enquiry?', answer: 'Provide a motor list with ratings and duties, preferred starting methods, supply details, control and communication requirements, and the available fault level.' },
    ],
    related: [{ label: 'PCC power distribution panels', to: '/products/lv-switchboards/pcc-panel' }, { label: 'VFD drives for motor control', to: '/products/automation-drives/vfd-drives' }],
  },
  'apfc-panel': {
    faqs: [
      { question: 'Why consider harmonics when selecting an APFC panel?', answer: 'Non-linear loads can introduce harmonics that affect a capacitor-bank installation. The network and load conditions should be assessed before choosing the compensation and any filtering arrangement.' },
      { question: 'What should I share for a power-factor correction enquiry?', answer: 'Share the supply details, load profile, existing and target power factor, and information about drives, UPS systems or other non-linear loads. Available power-quality measurements are also useful.' },
    ],
    related: [{ label: 'PCC power distribution panels', to: '/products/lv-switchboards/pcc-panel' }, { label: 'Industrial energy review services', to: '/services/industrial' }],
  },
  'amf-panel': {
    faqs: [
      { question: 'What does an AMF panel control?', answer: 'An automatic mains failure panel coordinates a standby-generator sequence and transfer between normal and standby supplies according to the specified control and interlocking scheme.' },
      { question: 'What information is needed for an AMF panel enquiry?', answer: 'Provide the normal supply and generator details, connected loads, preferred transfer and return sequence, and any existing equipment or interlocking requirements.' },
    ],
    related: [{ label: 'PCC power distribution panels', to: '/products/lv-switchboards/pcc-panel' }, { label: 'Turnkey electrical solutions', to: '/products/turnkey-solutions' }],
  },
  'bus-ducts': {
    faqs: [
      { question: 'When might a bus duct be considered?', answer: 'A bus duct can connect electrical distribution equipment using enclosed conductors instead of cables where the route, current duty and installation conditions make it suitable.' },
      { question: 'What details help define a bus-duct enquiry?', answer: 'Share the current and fault-duty requirements, connection points, approximate route, available clearances, installation environment and conductor preference, if any.' },
    ],
    related: [{ label: 'LV switchboards and distribution panels', to: '/products/lv-switchboards' }, { label: 'PCC power distribution panels', to: '/products/lv-switchboards/pcc-panel' }],
  },
  'dcs-systems': {
    faqs: [
      { question: 'What is a distributed control system used for?', answer: 'A DCS brings process control, field inputs and outputs, and operator information together in an architecture selected for the plant and its operating requirements.' },
      { question: 'What should be included in a DCS enquiry?', answer: 'Describe the process, control and I/O requirements, existing equipment, operator interfaces, communication interfaces and any availability or redundancy requirements.' },
    ],
    related: [{ label: 'PLC automation for machines and processes', to: '/products/automation-drives/plc-systems' }, { label: 'HMI and SCADA operator interfaces', to: '/products/automation-drives/hmi-scada' }],
  },
  'plc-systems': {
    faqs: [
      { question: 'What does PLC automation control?', answer: 'A PLC executes a programmed control sequence using inputs and outputs connected to a machine or process. It can communicate with operator interfaces and drives when specified.' },
      { question: 'What is useful to share for a PLC automation enquiry?', answer: 'Share the machine or process sequence, an I/O list if available, existing controller details, drive and HMI interfaces, and the expected testing and commissioning scope.' },
    ],
    related: [{ label: 'HMI and SCADA visualization', to: '/products/automation-drives/hmi-scada' }, { label: 'Industrial software and commissioning services', to: '/services/industrial' }],
  },
  'hmi-scada': {
    faqs: [
      { question: 'What is the difference between HMI and SCADA?', answer: 'An HMI provides an operator interface for a machine or system. SCADA typically supervises and presents information from connected equipment across a wider process; the boundaries depend on the application.' },
      { question: 'What should I share for an HMI or SCADA enquiry?', answer: 'Describe the process, existing controllers, required operator functions, communication interfaces, alarms and any data or visualization needs.' },
    ],
    related: [{ label: 'PLC automation and control', to: '/products/automation-drives/plc-systems' }, { label: 'DCS process control systems', to: '/products/automation-drives/dcs-systems' }],
  },
  'vfd-drives': {
    faqs: [
      { question: 'Will a VFD always save energy?', answer: 'No. The potential saving depends on the equipment, operating conditions and duty cycle. Pumps and fans with variable demand are examples where a speed-control assessment may be useful.' },
      { question: 'What information is needed to select a VFD?', answer: 'Share the motor nameplate details, supply, driven load, required speed range, torque and duty, operating environment and control interface. Selection requires an application-specific review.' },
    ],
    related: [{ label: 'MCC panels and motor starters', to: '/products/lv-switchboards/mcc-panel' }, { label: 'Industrial drives and components', to: '/products/industrial-components' }],
  },
}
