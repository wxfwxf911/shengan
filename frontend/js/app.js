// API 基础 URL
const API_BASE = '/api';

// 当前状态
let currentPage = 'equipment';
let currentProject = null;

// 类型特定字段配置
const TYPE_FIELDS = {
    // ========== 音箱类 ==========
    speaker: [
        { name: 'power_rms', label: '额定功率 RMS (W)', type: 'number' },
        { name: 'power_peak', label: '峰值功率 (W)', type: 'number' },
        { name: 'impedance', label: '标称阻抗 (Ω)', type: 'number' },
        { name: 'sensitivity', label: '灵敏度 1W/1m (dB)', type: 'number', step: '0.1' },
        { name: 'frequency_response', label: '频响范围 ±3dB', type: 'text', placeholder: '50Hz-20kHz' },
        { name: 'max_spl_calc', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'max_spl_peak', label: '峰值声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'coverage_h', label: '水平覆盖角 (°)', type: 'number' },
        { name: 'coverage_v', label: '垂直覆盖角 (°)', type: 'number' },
        { name: 'lf_driver', label: '低音单元', type: 'text', placeholder: '15" / 1x15" 钕磁' },
        { name: 'hf_driver', label: '高音单元', type: 'text', placeholder: '1.4" 压缩驱动器' },
        { name: 'crossover_freq', label: '分频点 (Hz)', type: 'text', placeholder: '1.6kHz' },
        { name: 'enclosure', label: '箱体材质', type: 'text', placeholder: '15mm 桦木夹板' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: '2x NL4 Speakon' }
    ],
    subwoofer: [
        { name: 'power_rms', label: '额定功率 RMS (W)', type: 'number' },
        { name: 'power_peak', label: '峰值功率 (W)', type: 'number' },
        { name: 'impedance', label: '标称阻抗 (Ω)', type: 'number' },
        { name: 'sensitivity', label: '灵敏度 1W/1m (dB)', type: 'number', step: '0.1' },
        { name: 'frequency_response', label: '频响范围 ±3dB', type: 'text', placeholder: '30Hz-150Hz' },
        { name: 'max_spl_calc', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'max_spl_peak', label: '峰值声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'lf_driver', label: '低音单元', type: 'text', placeholder: '18" / 2x18"' },
        { name: 'enclosure', label: '箱体材质', type: 'text', placeholder: '18mm 桦木夹板' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: '2x NL4 Speakon' }
    ],
    line_array: [
        { name: 'power_rms', label: '额定功率 RMS (W)', type: 'number' },
        { name: 'power_peak', label: '峰值功率 (W)', type: 'number' },
        { name: 'impedance', label: '标称阻抗 (Ω)', type: 'number' },
        { name: 'sensitivity', label: '灵敏度 1W/1m (dB)', type: 'number', step: '0.1' },
        { name: 'frequency_response', label: '频响范围 ±3dB', type: 'text', placeholder: '55Hz-20kHz' },
        { name: 'max_spl_calc', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'max_spl_peak', label: '峰值声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'coverage_h', label: '水平覆盖角 (°)', type: 'number' },
        { name: 'coverage_v', label: '垂直覆盖角 (°)', type: 'number' },
        { name: 'lf_driver', label: '低音单元', type: 'text', placeholder: '2x10" / 2x12"' },
        { name: 'hf_driver', label: '高音单元', type: 'text', placeholder: '2x1.4" / 3x1"' },
        { name: 'crossover_freq', label: '分频点 (Hz)', type: 'text', placeholder: '1.2kHz' },
        { name: 'rigging', label: '吊挂角度', type: 'text', placeholder: '0°-10°, 可调' },
        { name: 'enclosure', label: '箱体材质', type: 'text', placeholder: '桦木夹板' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: '2x NL4 Speakon' }
    ],
    column: [
        { name: 'power_rms', label: '额定功率 RMS (W)', type: 'number' },
        { name: 'power_peak', label: '峰值功率 (W)', type: 'number' },
        { name: 'impedance', label: '标称阻抗 (Ω)', type: 'number' },
        { name: 'sensitivity', label: '灵敏度 1W/1m (dB)', type: 'number', step: '0.1' },
        { name: 'frequency_response', label: '频响范围 ±3dB', type: 'text', placeholder: '80Hz-20kHz' },
        { name: 'max_spl_calc', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'coverage_h', label: '水平覆盖角 (°)', type: 'number' },
        { name: 'coverage_v', label: '垂直覆盖角 (°)', type: 'number' },
        { name: 'transducers', label: '单元配置', type: 'text', placeholder: '8x3" + 1x1"' },
        { name: 'enclosure', label: '箱体材质', type: 'text', placeholder: '铝合金' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: 'Phoenix, XLR' }
    ],
    monitor: [
        { name: 'power_rms', label: '额定功率 RMS (W)', type: 'number' },
        { name: 'power_peak', label: '峰值功率 (W)', type: 'number' },
        { name: 'impedance', label: '标称阻抗 (Ω)', type: 'number' },
        { name: 'sensitivity', label: '灵敏度 1W/1m (dB)', type: 'number', step: '0.1' },
        { name: 'frequency_response', label: '频响范围 ±3dB', type: 'text', placeholder: '60Hz-18kHz' },
        { name: 'max_spl_calc', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'coverage_h', label: '水平覆盖角 (°)', type: 'number' },
        { name: 'coverage_v', label: '垂直覆盖角 (°)', type: 'number' },
        { name: 'lf_driver', label: '低音单元', type: 'text', placeholder: '12" / 15"' },
        { name: 'hf_driver', label: '高音单元', type: 'text', placeholder: '1.4" 压缩驱动器' },
        { name: 'enclosure', label: '箱体材质', type: 'text', placeholder: '桦木夹板' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: '2x NL4 Speakon' }
    ],
    ceiling: [
        { name: 'power_rms', label: '额定功率 RMS (W)', type: 'number' },
        { name: 'power_peak', label: '峰值功率 (W)', type: 'number' },
        { name: 'impedance', label: '标称阻抗 (Ω)', type: 'number' },
        { name: 'sensitivity', label: '灵敏度 1W/1m (dB)', type: 'number', step: '0.1' },
        { name: 'frequency_response', label: '频响范围 ±3dB', type: 'text', placeholder: '70Hz-20kHz' },
        { name: 'max_spl_calc', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'coverage', label: '覆盖角 (°)', type: 'number' },
        { name: 'lf_driver', label: '低音单元', type: 'text', placeholder: '6.5" / 8"' },
        { name: 'hf_driver', label: '高音单元', type: 'text', placeholder: '1" 球顶高音' },
        { name: 'cutout', label: '开孔尺寸 (mm)', type: 'text', placeholder: 'Ø245' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: 'Phoenix, Euroblock' },
        { name: 'transformer_tap', label: '定压功率 (W)', type: 'text', placeholder: '70V/100V: 5/10/20/40W' }
    ],

    // ========== 功放类 ==========
    amplifier: [
        { name: 'power_8ohm', label: '功率 @ 8Ω (W)', type: 'number' },
        { name: 'power_4ohm', label: '功率 @ 4Ω (W)', type: 'number' },
        { name: 'power_2ohm', label: '功率 @ 2Ω (W)', type: 'number' },
        { name: 'bridge_8ohm', label: '桥接功率 @ 8Ω (W)', type: 'number' },
        { name: 'bridge_4ohm', label: '桥接功率 @ 4Ω (W)', type: 'number' },
        { name: 'channels', label: '通道数', type: 'number' },
        { name: 'amp_class', label: '功放类别', type: 'text', placeholder: 'Class AB / D / H' },
        { name: 'thd_n', label: '总谐波失真+噪声 THD+N', type: 'text', placeholder: '<0.05% (20Hz-20kHz)' },
        { name: 'snr', label: '信噪比 (dBA)', type: 'number' },
        { name: 'damping_factor', label: '阻尼系数', type: 'number' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '20Hz-20kHz ±0.5dB' },
        { name: 'input_sensitivity', label: '输入灵敏度 (V)', type: 'number', step: '0.01' },
        { name: 'input_impedance', label: '输入阻抗 (kΩ)', type: 'number' },
        { name: 'input_connectors', label: '输入接口', type: 'text', placeholder: 'XLR, TRS, RCA' },
        { name: 'output_connectors', label: '输出接口', type: 'text', placeholder: 'Speakon NL4, 接线柱' },
        { name: 'protection', label: '保护功能', type: 'text', placeholder: '削波、过热、直流、短路' }
    ],
    digital_amp: [
        { name: 'power_8ohm', label: '功率 @ 8Ω (W)', type: 'number' },
        { name: 'power_4ohm', label: '功率 @ 4Ω (W)', type: 'number' },
        { name: 'bridge_8ohm', label: '桥接功率 @ 8Ω (W)', type: 'number' },
        { name: 'channels', label: '通道数', type: 'number' },
        { name: 'amp_class', label: '功放类别', type: 'text', placeholder: 'Class D' },
        { name: 'thd_n', label: '总谐波失真+噪声 THD+N', type: 'text', placeholder: '<0.1%' },
        { name: 'snr', label: '信噪比 (dBA)', type: 'number' },
        { name: 'damping_factor', label: '阻尼系数', type: 'number' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '20Hz-20kHz ±1dB' },
        { name: 'dsp_builtin', label: '内置 DSP', type: 'text', placeholder: '是/否 — PEQ、延时、限幅、分频' },
        { name: 'input_connectors', label: '输入接口', type: 'text', placeholder: '模拟 XLR, AES/EBU, Dante' },
        { name: 'output_connectors', label: '输出接口', type: 'text', placeholder: 'Speakon NL4' },
        { name: 'network_control', label: '网络控制', type: 'text', placeholder: '以太网, Dante, AES70' },
        { name: 'protection', label: '保护功能', type: 'text', placeholder: '削波、过热、直流、短路、VHF' }
    ],

    // ========== 处理器类 ==========
    processor: [
        { name: 'input_channels', label: '输入通道', type: 'number' },
        { name: 'output_channels', label: '输出通道', type: 'number' },
        { name: 'sample_rate', label: '采样率 (kHz)', type: 'number' },
        { name: 'bit_depth', label: '比特深度', type: 'text', placeholder: '24-bit / 32-bit 浮点' },
        { name: 'latency', label: '系统延迟 (ms)', type: 'number', step: '0.01' },
        { name: 'dynamic_range', label: '动态范围 (dB)', type: 'number' },
        { name: 'snr', label: '信噪比 (dBA)', type: 'number' },
        { name: 'thd_n', label: '总谐波失真+噪声 THD+N', type: 'text', placeholder: '<0.005%' },
        { name: 'eq_per_channel', label: '每通道 EQ 段数', type: 'text', placeholder: '8段参量EQ' },
        { name: 'crossover', label: '分频', type: 'text', placeholder: '巴特沃斯/林奎茨-瑞利 最高48dB/Oct' },
        { name: 'delay_per_channel', label: '每通道延时 (ms)', type: 'number' },
        { name: 'feedback_suppression', label: '反馈抑制', type: 'text', placeholder: '是/否' },
        { name: 'aec', label: '回声消除 AEC', type: 'text', placeholder: '是/否' },
        { name: 'auto_mixer', label: '自动混音', type: 'text', placeholder: '是/否 — Dugan/门控' },
        { name: 'ducker', label: '闪避', type: 'text', placeholder: '是/否' },
        { name: 'input_connectors', label: '输入接口', type: 'text', placeholder: 'XLR, Phoenix, AES/EBU' },
        { name: 'output_connectors', label: '输出接口', type: 'text', placeholder: 'XLR, Phoenix, AES/EBU' },
        { name: 'network_control', label: '网络控制', type: 'text', placeholder: 'TCP/IP, RS-232, RS-485, Dante' }
    ],
    dsp: [
        { name: 'input_channels', label: '输入通道', type: 'number' },
        { name: 'output_channels', label: '输出通道', type: 'number' },
        { name: 'sample_rate', label: '采样率 (kHz)', type: 'number' },
        { name: 'bit_depth', label: '比特深度', type: 'text', placeholder: '24-bit / 32-bit 浮点' },
        { name: 'latency', label: '系统延迟 (ms)', type: 'number', step: '0.01' },
        { name: 'dynamic_range', label: '动态范围 (dB)', type: 'number' },
        { name: 'snr', label: '信噪比 (dBA)', type: 'number' },
        { name: 'thd_n', label: '总谐波失真+噪声 THD+N', type: 'text', placeholder: '<0.005%' },
        { name: 'eq_per_channel', label: '每通道 EQ 段数', type: 'text', placeholder: '8-10段参量EQ' },
        { name: 'crossover', label: '分频', type: 'text', placeholder: 'LR/巴特沃斯 最高48dB/Oct' },
        { name: 'delay_per_channel', label: '每通道延时 (ms)', type: 'number' },
        { name: 'feedback_suppression', label: '反馈抑制', type: 'text', placeholder: '是/否' },
        { name: 'aec', label: '回声消除 AEC', type: 'text', placeholder: '是/否' },
        { name: 'auto_mixer', label: '自动混音', type: 'text', placeholder: '是/否' },
        { name: 'ducker', label: '闪避', type: 'text', placeholder: '是/否' },
        { name: 'compressor_limiter', label: '压缩/限幅', type: 'text', placeholder: '是/否' },
        { name: 'input_connectors', label: '输入接口', type: 'text', placeholder: 'XLR, Phoenix, Dante' },
        { name: 'output_connectors', label: '输出接口', type: 'text', placeholder: 'XLR, Phoenix, Dante' },
        { name: 'network_control', label: '网络控制', type: 'text', placeholder: 'TCP/IP, Dante, AES70' }
    ],
    eq: [
        { name: 'channels', label: '通道数', type: 'number' },
        { name: 'bands_per_channel', label: '每通道频段数', type: 'number' },
        { name: 'filter_type', label: '滤波器类型', type: 'text', placeholder: '参量、图示、高通、低通' },
        { name: 'frequency_range', label: '频率范围', type: 'text', placeholder: '20Hz-20kHz' },
        { name: 'thd_n', label: '总谐波失真+噪声 THD+N', type: 'text', placeholder: '<0.005%' },
        { name: 'snr', label: '信噪比 (dBA)', type: 'number' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: 'XLR, TRS' }
    ],
    crossover: [
        { name: 'input_channels', label: '输入通道', type: 'number' },
        { name: 'output_channels', label: '输出通道', type: 'number' },
        { name: 'crossover_type', label: '分频类型', type: 'text', placeholder: '二分频 / 三分频 / 四分频 立体声' },
        { name: 'slope', label: '斜率 (dB/oct)', type: 'text', placeholder: '12, 24, 48 — LR/巴特沃斯/贝塞尔' },
        { name: 'frequency_range', label: '频率范围', type: 'text', placeholder: '20Hz-20kHz' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: 'XLR' }
    ],
    feedback: [
        { name: 'channels', label: '通道数', type: 'number' },
        { name: 'filters_per_channel', label: '每通道滤波器数', type: 'number' },
        { name: 'filter_type', label: '滤波器类型', type: 'text', placeholder: '参量、陷波、动态' },
        { name: 'sample_rate', label: '采样率 (kHz)', type: 'number' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: 'XLR' }
    ],
    matrix: [
        { name: 'input_channels', label: '输入通道', type: 'number' },
        { name: 'output_channels', label: '输出通道', type: 'number' },
        { name: 'snr', label: '信噪比 (dBA)', type: 'number' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: 'Phoenix, XLR' },
        { name: 'dante', label: 'Dante 支持', type: 'text', placeholder: '是/否 — 端口数' },
        { name: 'network_control', label: '网络控制', type: 'text', placeholder: 'TCP/IP, RS-232, RS-485' }
    ],

    // ========== 调音台类 ==========
    mixer_digital: [
        { name: 'input_channels_mono', label: '单声道输入', type: 'number' },
        { name: 'input_channels_stereo', label: '立体声输入', type: 'number' },
        { name: 'mix_buses', label: '混音母线', type: 'number' },
        { name: 'groups', label: '编组', type: 'number' },
        { name: 'aux_sends', label: 'AUX 发送', type: 'number' },
        { name: 'matrix', label: '矩阵输出', type: 'number' },
        { name: 'dca_vca', label: 'DCA/VCA 编组', type: 'number' },
        { name: 'eq_per_channel', label: '每通道 EQ 段数', type: 'text', placeholder: '4段参量EQ' },
        { name: 'faders', label: '推子数', type: 'number' },
        { name: 'motorized_faders', label: '电动推子', type: 'text', placeholder: '是/否' },
        { name: 'effects_engine', label: '内置效果器', type: 'text', placeholder: '混响、延时、合唱、镶边' },
        { name: 'phantom_power', label: '幻象电源', type: 'text', placeholder: '+48V, 全部/分组切换' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '20Hz-20kHz +0/-1dB' },
        { name: 'thd_n', label: '总谐波失真+噪声 THD+N', type: 'text', placeholder: '<0.005%' },
        { name: 'snr', label: '信噪比 (dBA)', type: 'number' },
        { name: 'dante', label: 'Dante 支持', type: 'text', placeholder: '是/否 — 通道数' },
        { name: 'multi_track', label: '多轨录音', type: 'text', placeholder: '是/否 — USB/SD卡/Dante' },
        { name: 'wireless_control', label: '无线控制', type: 'text', placeholder: '是/否 — Wi-Fi, App' },
        { name: 'input_connectors', label: '输入接口', type: 'text', placeholder: 'XLR, TRS, AES/EBU, Dante' },
        { name: 'output_connectors', label: '输出接口', type: 'text', placeholder: 'XLR, TRS, AES/EBU, Dante' }
    ],
    mixer_analog: [
        { name: 'input_channels_mono', label: '单声道输入', type: 'number' },
        { name: 'input_channels_stereo', label: '立体声输入', type: 'number' },
        { name: 'mix_buses', label: '混音母线', type: 'number' },
        { name: 'groups', label: '编组', type: 'number' },
        { name: 'aux_sends', label: 'AUX 发送', type: 'number' },
        { name: 'eq_per_channel', label: '每通道 EQ 段数', type: 'text', placeholder: '3段 / 4段' },
        { name: 'faders', label: '推子数', type: 'number' },
        { name: 'phantom_power', label: '幻象电源', type: 'text', placeholder: '+48V, 全部/分组切换' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '20Hz-20kHz +0/-1dB' },
        { name: 'thd_n', label: '总谐波失真+噪声 THD+N', type: 'text', placeholder: '<0.01%' },
        { name: 'snr', label: '信噪比 (dBA)', type: 'number' },
        { name: 'input_connectors', label: '输入接口', type: 'text', placeholder: 'XLR, TRS, RCA' },
        { name: 'output_connectors', label: '输出接口', type: 'text', placeholder: 'XLR, TRS, RCA' }
    ],
    mixer: [
        { name: 'input_channels_mono', label: '单声道输入', type: 'number' },
        { name: 'input_channels_stereo', label: '立体声输入', type: 'number' },
        { name: 'mix_buses', label: '混音母线', type: 'number' },
        { name: 'aux_sends', label: 'AUX 发送', type: 'number' },
        { name: 'eq_per_channel', label: '每通道 EQ 段数', type: 'text', placeholder: '3段' },
        { name: 'faders', label: '推子数', type: 'number' },
        { name: 'phantom_power', label: '幻象电源', type: 'text', placeholder: '+48V 是/否' },
        { name: 'input_connectors', label: '输入接口', type: 'text', placeholder: 'XLR, TRS' },
        { name: 'output_connectors', label: '输出接口', type: 'text', placeholder: 'XLR, TRS' }
    ],

    // ========== 话筒类 ==========
    microphone_wired: [
        { name: 'transducer_type', label: '换能器类型', type: 'text', placeholder: '动圈 / 电容 / 铝带' },
        { name: 'polar_pattern', label: '指向性', type: 'text', placeholder: '心形 / 超心形 / 全向 / 8字形' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '50Hz-18kHz' },
        { name: 'sensitivity', label: '灵敏度 (mV/Pa)', type: 'number', step: '0.1' },
        { name: 'max_spl', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'impedance', label: '输出阻抗 (Ω)', type: 'number' },
        { name: 'self_noise', label: '本底噪声 (dBA)', type: 'number', step: '0.1' },
        { name: 'snr', label: '信噪比 (dBA)', type: 'number' },
        { name: 'connector', label: '接口', type: 'text', placeholder: '3针 XLR' },
        { name: 'phantom_power', label: '幻象电源', type: 'text', placeholder: '是/否 — +48V' }
    ],
    microphone_wireless: [
        { name: 'transducer_type', label: '换能器类型', type: 'text', placeholder: '动圈 / 电容' },
        { name: 'polar_pattern', label: '指向性', type: 'text', placeholder: '心形 / 超心形 / 全向' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '50Hz-18kHz' },
        { name: 'sensitivity', label: '灵敏度 (mV/Pa)', type: 'number', step: '0.1' },
        { name: 'max_spl', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'rf_band', label: '无线频段', type: 'text', placeholder: 'UHF 470-960MHz / 2.4GHz' },
        { name: 'rf_range', label: '有效距离 (m)', type: 'number' },
        { name: 'channels_available', label: '可用通道数', type: 'number' },
        { name: 'battery_life', label: '电池续航', type: 'text', placeholder: '8小时 (AA×2) / 12小时 (锂电)' },
        { name: 'battery_type', label: '电池类型', type: 'text', placeholder: 'AA 碱性 / 锂离子 充电' },
        { name: 'connector', label: '接收机接口', type: 'text', placeholder: 'XLR, 6.35mm TRS' },
        { name: 'diversity', label: '分集接收', type: 'text', placeholder: '真分集 / 天线分集' }
    ],
    microphone_headset: [
        { name: 'transducer_type', label: '换能器类型', type: 'text', placeholder: '电容 / 驻极体' },
        { name: 'polar_pattern', label: '指向性', type: 'text', placeholder: '全向 / 心形' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '20Hz-20kHz' },
        { name: 'sensitivity', label: '灵敏度 (mV/Pa)', type: 'number', step: '0.1' },
        { name: 'max_spl', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'impedance', label: '输出阻抗 (Ω)', type: 'number' },
        { name: 'connector', label: '接口', type: 'text', placeholder: '3.5mm / TA4F / Mini XLR' },
        { name: 'phantom_power', label: '幻象电源', type: 'text', placeholder: '是/否 (通常 1.5-10V)' },
        { name: 'wireless', label: '无线支持', type: 'text', placeholder: '是/否 — 配合腰包发射机' }
    ],
    microphone_lavalier: [
        { name: 'transducer_type', label: '换能器类型', type: 'text', placeholder: '电容 / 驻极体' },
        { name: 'polar_pattern', label: '指向性', type: 'text', placeholder: '全向 / 心形' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '50Hz-18kHz' },
        { name: 'sensitivity', label: '灵敏度 (mV/Pa)', type: 'number', step: '0.1' },
        { name: 'max_spl', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'impedance', label: '输出阻抗 (Ω)', type: 'number' },
        { name: 'self_noise', label: '本底噪声 (dBA)', type: 'number', step: '0.1' },
        { name: 'connector', label: '接口', type: 'text', placeholder: '3.5mm / TA4F / Mini XLR' },
        { name: 'phantom_power', label: '幻象电源', type: 'text', placeholder: '是/否 (1.5-10V 偏置)' }
    ],
    microphone_gooseneck: [
        { name: 'transducer_type', label: '换能器类型', type: 'text', placeholder: '电容 / 驻极体' },
        { name: 'polar_pattern', label: '指向性', type: 'text', placeholder: '心形 / 超心形 / 超心形' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '50Hz-17kHz' },
        { name: 'sensitivity', label: '灵敏度 (mV/Pa)', type: 'number', step: '0.1' },
        { name: 'max_spl', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'impedance', label: '输出阻抗 (Ω)', type: 'number' },
        { name: 'self_noise', label: '本底噪声 (dBA)', type: 'number', step: '0.1' },
        { name: 'connector', label: '接口', type: 'text', placeholder: '3针 XLR / 3.5mm / Phoenix' },
        { name: 'phantom_power', label: '幻象电源', type: 'text', placeholder: '是/否 — +48V 或 9-52V' },
        { name: 'length', label: '杆长 (mm)', type: 'number' },
        { name: 'led_ring', label: 'LED 指示灯', type: 'text', placeholder: '是/否' }
    ],
    microphone: [
        { name: 'transducer_type', label: '换能器类型', type: 'text', placeholder: '动圈 / 电容' },
        { name: 'polar_pattern', label: '指向性', type: 'text', placeholder: '心形 / 全向 / 8字形' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '50Hz-18kHz' },
        { name: 'sensitivity', label: '灵敏度', type: 'text', placeholder: '-54dBV/Pa (1.6mV/Pa)' },
        { name: 'max_spl', label: '最大声压级 (dB)', type: 'number', step: '0.1' },
        { name: 'impedance', label: '输出阻抗 (Ω)', type: 'number' },
        { name: 'connector', label: '接口', type: 'text', placeholder: '3针 XLR / 3.5mm' }
    ],

    // ========== 效果与周边 ==========
    effects: [
        { name: 'effect_types', label: '效果类型', type: 'text', placeholder: '混响、延时、合唱、镶边、移调' },
        { name: 'presets', label: '预设数量', type: 'number' },
        { name: 'input_channels', label: '输入通道', type: 'number' },
        { name: 'output_channels', label: '输出通道', type: 'number' },
        { name: 'sample_rate', label: '采样率 (kHz)', type: 'number' },
        { name: 'frequency_response', label: '频响范围', type: 'text', placeholder: '20Hz-20kHz' },
        { name: 'thd_n', label: '总谐波失真+噪声 THD+N', type: 'text', placeholder: '<0.01%' },
        { name: 'snr', label: '信噪比 (dBA)', type: 'number' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: 'XLR, TRS' },
        { name: 'midi', label: 'MIDI 控制', type: 'text', placeholder: '是/否 — IN/OUT/THRU' },
        { name: 'usb', label: 'USB 接口', type: 'text', placeholder: '是/否 — 音频/MIDI接口' }
    ],
    compressor: [
        { name: 'channels', label: '通道数', type: 'number' },
        { name: 'compressor_type', label: '压缩类型', type: 'text', placeholder: 'VCA / FET / 光电 / 电子管' },
        { name: 'ratio', label: '压缩比', type: 'text', placeholder: '1:1 to ∞:1' },
        { name: 'threshold_range', label: '阈值范围 (dB)', type: 'text', placeholder: '-40 to +20 dBu' },
        { name: 'attack', label: '启动时间 (ms)', type: 'text', placeholder: '0.1-200ms' },
        { name: 'release', label: '释放时间 (ms)', type: 'text', placeholder: '50ms-3s (自动/手动)' },
        { name: 'makeup_gain', label: '补偿增益 (dB)', type: 'text', placeholder: '-20 to +20dB' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: 'XLR, TRS' },
        {name: 'sidechain', label: '侧链', type: 'text', placeholder: '是/否' }
    ],
    gate: [
        { name: 'channels', label: '通道数', type: 'number' },
        { name: 'threshold_range', label: '阈值范围 (dB)', type: 'text', placeholder: '-60 to +20 dBu' },
        { name: 'attack', label: '启动时间 (ms)', type: 'text', placeholder: '0.01-100ms' },
        { name: 'hold', label: '保持时间 (ms)', type: 'text', placeholder: '0-500ms' },
        { name: 'release', label: '释放时间 (ms)', type: 'text', placeholder: '10ms-3s' },
        { name: 'range', label: '衰减范围 (dB)', type: 'text', placeholder: '-80 to 0dB' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: 'XLR, TRS' },
        { name: 'sidechain', label: '侧链', type: 'text', placeholder: '是/否 — 键控输入' }
    ],
    recorder: [
        { name: 'channels', label: '录音通道', type: 'number' },
        { name: 'sample_rate', label: '采样率 (kHz)', type: 'number' },
        { name: 'bit_depth', label: '比特深度', type: 'text', placeholder: '16-bit / 24-bit' },
        { name: 'format', label: '录音格式', type: 'text', placeholder: 'WAV, MP3, BWF' },
        { name: 'storage', label: '存储介质', type: 'text', placeholder: 'SD卡(最大256GB), U盘' },
        { name: 'connectors', label: '音频接口', type: 'text', placeholder: 'XLR, TRS, RCA' },
        { name: 'battery_life', label: '电池续航 (小时)', type: 'number' },
        { name: 'phantom_power', label: '幻象电源', type: 'text', placeholder: '是/否 — +48V' }
    ],
    di_box: [
        { name: 'channels', label: '通道数', type: 'number' },
        { name: 'input_type', label: '输入类型', type: 'text', placeholder: '有源 / 无源' },
        { name: 'input_impedance', label: '输入阻抗', type: 'text', placeholder: '有源: 1MΩ / 无源: 50kΩ' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: '输入: 6.35mm / 输出: XLR' },
        { name: 'ground_lift', label: '接地开关', type: 'text', placeholder: '是/否' },
        { name: 'pad', label: '衰减 (dB)', type: 'text', placeholder: '-15dB, -30dB' },
        { name: 'phantom_power', label: '幻象供电', type: 'text', placeholder: '有源: 需要+48V / 无源: 不需要' }
    ],
    converter: [
        { name: 'input_type', label: '输入类型', type: 'text', placeholder: '模拟 / AES/EBU / ADAT / MADI' },
        { name: 'output_type', label: '输出类型', type: 'text', placeholder: 'Dante / USB / AVB / AES67' },
        { name: 'channels', label: '通道数', type: 'number' },
        { name: 'sample_rate', label: '采样率 (kHz)', type: 'number' },
        { name: 'bit_depth', label: '比特深度', type: 'text', placeholder: '24-bit / 32-bit 浮点' },
        { name: 'latency', label: '延迟 (ms)', type: 'number', step: '0.1' },
        { name: 'connectors', label: '接口', type: 'text', placeholder: 'XLR, RJ45, USB, 光纤' }
    ],

    // ========== 其他 ==========
    sequencer: [
        { name: 'channels', label: '输出通道', type: 'number' },
        { name: 'max_current', label: '最大电流 (A)', type: 'number' },
        { name: 'voltage', label: '工作电压 (V)', type: 'text', placeholder: '220V AC / 110V AC' },
        { name: 'delay_per_channel', label: '每通道延时 (s)', type: 'number' },
        { name: 'connectors', label: '输出接口', type: 'text', placeholder: '国标 / IEC / 万能插座' },
        { name: 'network_control', label: '网络控制', type: 'text', placeholder: 'RS-232 / TCP/IP / 否' }
    ],
    rack: [
        { name: 'rack_units', label: '机架高度 (U)', type: 'number' },
        { name: 'depth', label: '深度 (mm)', type: 'number' },
        { name: 'load_capacity', label: '承重 (kg)', type: 'number' },
        { name: 'material', label: '材质', type: 'text', placeholder: '钢材 / 铝合金 / ABS' },
        { name: 'ventilation', label: '通风方式', type: 'text', placeholder: '前后通风 / 侧通风 / 风扇' }
    ],
    cable: [
        { name: 'cable_type', label: '线材类型', type: 'text', placeholder: 'XLR平衡音频线 / NL4音箱线 / TRS音频线' },
        { name: 'length', label: '长度 (m)', type: 'number' },
        { name: 'gauge', label: '线规/截面积', type: 'text', placeholder: '2x1.5mm² / 2x2.5mm² / AWG14' },
        { name: 'shielding', label: '屏蔽方式', type: 'text', placeholder: '螺旋屏蔽 / 编织屏蔽 / 双层屏蔽 / 无' },
        { name: 'connector_a', label: 'A端接头', type: 'text', placeholder: 'XLR-M / Speakon NL4 / TRS 6.35mm' },
        { name: 'connector_b', label: 'B端接头', type: 'text', placeholder: 'XLR-F / Speakon NL4 / TRS 6.35mm' }
    ],
    stand: [
        { name: 'max_height', label: '最大高度 (m)', type: 'number', step: '0.1' },
        { name: 'min_height', label: '最小高度 (m)', type: 'number', step: '0.1' },
        { name: 'load_capacity', label: '承重 (kg)', type: 'number' },
        { name: 'base_type', label: '底座类型', type: 'text', placeholder: '三脚 / 圆盘 / 方板' },
        { name: 'material', label: '材质', type: 'text', placeholder: '钢材 / 铝合金 / 铸铁' }
    ],
    other: [
        { name: 'specifications', label: '自定义规格', type: 'text', placeholder: '自由填写自定义参数' }
    ]
};

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initModals();
    initForms();
    initInventoryForm();
    loadEquipment();
    loadInventory();
    loadProjects();
});

// 导航切换
function initNavigation() {
    document.querySelectorAll('.sidebar-nav-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = btn.dataset.page;
            switchPage(page);
        });
    });
}

function switchPage(page) {
    currentPage = page;
    // 侧边栏激活态
    document.querySelectorAll('.sidebar-nav-item').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.sidebar-nav-item[data-page="${page}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    // 页面切换
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`${page}-page`).classList.add('active');

    // 顶栏标题
    const titles = { equipment: '设备库', inventory: '库存管理', projects: '项目方案' };
    const breadcrumbs = { equipment: '设备库', inventory: '库存管理', projects: '项目方案' };
    document.getElementById('topbar-title').textContent = titles[page] || page;
    document.getElementById('topbar-breadcrumb').textContent = breadcrumbs[page] || page;

    if (page === 'equipment') loadEquipment();
    if (page === 'inventory') loadInventory();
    if (page === 'projects') loadProjects();

    // 移动端关闭侧边栏
    document.getElementById('sidebar').classList.remove('open');
}

// 移动端侧边栏切换
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

// Toast 通知系统
function showToast(message, type = 'info', duration = 3500) {
    const container = document.getElementById('toast-container');
    const icons = { success: '&#10003;', error: '&#10007;', info: '&#8505;' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span>${message}`;
    toast.addEventListener('click', () => removeToast(toast));
    container.appendChild(toast);
    setTimeout(() => removeToast(toast), duration);
}

function removeToast(toast) {
    if (!toast.parentNode) return;
    toast.classList.add('fade-out');
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 250);
}

// 弹窗控制
function initModals() {
    document.querySelectorAll('[data-close]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.dataset.close;
            document.getElementById(modalId).classList.remove('active');
        });
    });

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    });

    // 打开弹窗按钮
    document.getElementById('btn-add-equipment').addEventListener('click', () => openEquipmentModal());
    document.getElementById('btn-add-project').addEventListener('click', () => openProjectModal());
    document.getElementById('btn-add-inventory').addEventListener('click', () => openInventoryModal());
    document.getElementById('btn-add-item').addEventListener('click', () => openItemModal());
    document.getElementById('btn-print-proposal').addEventListener('click', () => printProposal());
    document.getElementById('btn-edit-project').addEventListener('click', () => editProject());
    document.getElementById('btn-delete-project').addEventListener('click', () => deleteProject());
}

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// 通用 API 请求
async function apiGet(url) {
    const res = await fetch(API_BASE + url);
    if (!res.ok) throw await parseApiError(res);
    return await res.json();
}

async function apiPost(url, data) {
    const res = await fetch(API_BASE + url, {
        method: 'POST',
        body: data
    });
    if (!res.ok) throw await parseApiError(res);
    return await res.json();
}

async function apiPut(url, data) {
    const res = await fetch(API_BASE + url, {
        method: 'PUT',
        body: data
    });
    if (!res.ok) throw await parseApiError(res);
    return await res.json();
}

async function apiDelete(url) {
    const res = await fetch(API_BASE + url, { method: 'DELETE' });
    if (!res.ok) throw await parseApiError(res);
    return await res.json();
}

async function parseApiError(res) {
    try {
        const data = await res.json();
        if (Array.isArray(data.detail)) {
            const msgs = data.detail.map(d => d.msg || d.toString());
            return new Error(`请求失败 (${res.status}): ${msgs.join('; ')}`);
        }
        return new Error(`请求失败 (${res.status}): ${data.detail || data.message || res.statusText}`);
    } catch (e) {
        return new Error(`请求失败 (${res.status}): ${res.statusText}`);
    }
}

// 清除设备筛选条件
function clearEquipmentFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('brand-filter').value = '';
    document.getElementById('category-filter').value = '';
    updateFilterActiveState();
    loadEquipment();
}

// 高亮有值的筛选框
function updateFilterActiveState() {
    const inputs = ['search-input', 'brand-filter', 'category-filter'];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el && el.value) {
            el.classList.add('filter-active');
        } else if (el) {
            el.classList.remove('filter-active');
        }
    });
}

// 加载设备列表
async function loadEquipment() {
    try {
        const search = document.getElementById('search-input').value;
        const brand = document.getElementById('brand-filter').value;
        const category = document.getElementById('category-filter').value;

        let url = '/equipment?';
        if (search) url += `search=${encodeURIComponent(search)}&`;
        if (brand) url += `brand=${encodeURIComponent(brand)}&`;
        if (category) url += `category=${encodeURIComponent(category)}&`;

        const data = await apiGet(url);
        renderEquipment(data.items || data);
        updateFilterActiveState();
        loadFilterOptions();
    } catch (err) {
        console.error('加载设备失败:', err);
    }
}

function renderEquipment(items) {
    const container = document.getElementById('equipment-list');
    if (!items || items.length === 0) {
        const search = document.getElementById('search-input').value;
        const brand = document.getElementById('brand-filter').value;
        const category = document.getElementById('category-filter').value;
        const hasFilters = search || brand || category;

        container.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1;">
                <div class="empty-state-icon">${hasFilters ? '&#128269;' : '&#9835;'}</div>
                <h3>${hasFilters ? '当前筛选无结果' : '暂无设备'}</h3>
                <p>${hasFilters ? '试试调整或清除筛选条件' : '点击"+ 录入设备"开始建立设备库'}</p>
                ${hasFilters ? '<button class="btn btn-secondary" onclick="clearEquipmentFilters()" style="margin-top:12px;">清除筛选</button>' : ''}
            </div>
        `;
        return;
    }

    container.innerHTML = items.map(item => {
        const extra = item.extra_params ? (typeof item.extra_params === 'string' ? JSON.parse(item.extra_params) : item.extra_params) : {};
        const paramFields = getParamFields(item.category, extra);
        const brandClass = getBrandClass(item.brand);
        return `
        <div class="card" data-id="${item.id}">
            <div class="card-image-wrap">
                ${item.image_path
                    ? `<img src="${item.image_path}" class="card-image" alt="${item.model}" loading="lazy">`
                    : `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-tertiary);font-size:40px;">&#9835;</div>`}
            </div>
            <div class="card-body">
                <span class="card-brand-tag ${brandClass}">${item.brand}</span>
                <h3>${item.model}</h3>
                <div class="meta">${formatCategory(item.category)}${item.weight_kg ? ' &middot; ' + item.weight_kg + 'kg' : ''}</div>
                ${paramFields ? `<div class="params">${paramFields}</div>` : ''}
                <div class="actions">
                    <button class="btn-icon" onclick="editEquipment(${item.id})" title="编辑">&#9998;</button>
                    <button class="btn-icon" onclick="deleteEquipment(${item.id})" title="删除" style="color:var(--danger);">&#10005;</button>
                </div>
            </div>
        </div>
    `}).join('');
}

function getBrandClass(brand) {
    if (!brand) return 'default';
    const slug = brand.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-');
    const known = ['jbl','l-acoustics','bose','ev','shure','db-audiotechnik','meyer-sound','yamaha','sennheiser','allen-heath','soundcraft','midia','qsc','crown','powersoft','lab-gruppen','bss','symetrix','xta','behringer'];
    return known.includes(slug) ? slug : 'default';
}

function getParamFields(category, extra) {
    const fields = TYPE_FIELDS[category] || [];
    const keyFields = fields.slice(0, 4);
    return keyFields.map(field => {
        const value = extra[field.name];
        if (!value) return '';
        const label = field.label.replace(/ \([^)]*\)/, '');
        let displayVal = value;
        // 自动添加单位后缀
        if (field.name.toLowerCase().includes('power') || (field.label.includes('dB') && !field.label.includes('SPL'))) displayVal += 'W';
        else if (field.name === 'impedance') displayVal += 'Ω';
        else if (field.name === 'sensitivity') displayVal += 'dB';
        else if (field.name.toLowerCase().includes('spl')) displayVal += 'dB';
        else if (field.name === 'coverage_h' || field.name === 'coverage_v') displayVal += '°';
        return `<div><div class="param-label">${label}</div><div class="param-value">${displayVal}</div></div>`;
    }).filter(Boolean).join('');
}

async function loadFilterOptions() {
    try {
        const brands = await apiGet('/equipment/brands');
        const categories = await apiGet('/equipment/categories');

        const brandSelect = document.getElementById('brand-filter');
        const currentBrand = brandSelect.value;
        brandSelect.innerHTML = '<option value="">全部品牌</option>' + brands.brands.map(b => `<option value="${b}">${b}</option>`).join('');
        brandSelect.value = currentBrand;

        const categorySelect = document.getElementById('category-filter');
        const currentCategory = categorySelect.value;
        categorySelect.innerHTML = '<option value="">全部类型</option>' + categories.categories.map(c => `<option value="${c}">${formatCategory(c)}</option>`).join('');
        categorySelect.value = currentCategory;

        // 绑定筛选事件
        document.getElementById('search-input').oninput = debounce(loadEquipment, 300);
        document.getElementById('brand-filter').onchange = loadEquipment;
        document.getElementById('category-filter').onchange = loadEquipment;
    } catch (err) {
        console.error('Failed to load filter options:', err);
    }
}

function formatCategory(category) {
    const map = {
        'speaker': '全频音箱',
        'subwoofer': '超低音箱',
        'line_array': '线阵列',
        'column': '音柱',
        'monitor': '返听音箱',
        'ceiling': '吸顶音箱',
        'amplifier': '模拟功放',
        'digital_amp': '数字功放',
        'processor': '数字处理器',
        'eq': '均衡器',
        'crossover': '分频器',
        'feedback': '反馈抑制器',
        'matrix': '音频矩阵',
        'dsp': 'DSP处理器',
        'mixer_analog': '模拟调音台',
        'mixer_digital': '数字调音台',
        'mixer': '调音台（通用）',
        'microphone_wired': '有线话筒',
        'microphone_wireless': '无线话筒',
        'microphone_headset': '头戴话筒',
        'microphone_lavalier': '领夹话筒',
        'microphone_gooseneck': '鹅颈话筒',
        'microphone': '话筒（通用）',
        'effects': '效果器',
        'compressor': '压限器',
        'gate': '噪声门',
        'recorder': '录音机',
        'di_box': 'DI盒',
        'converter': '信号转换器',
        'sequencer': '电源时序器',
        'rack': '机柜',
        'cable': '线材',
        'stand': '支架',
        'other': '其他'
    };
    return map[category] || category;
}

function debounce(fn, delay) {
    let timer = null;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

// 设备弹窗
function openEquipmentModal(equipment = null) {
    const form = document.getElementById('equipment-form');
    const idField = document.getElementById('equipment-id');
    const modalTitle = document.querySelector('#equipment-modal h3');

    form.reset();
    idField.value = equipment ? equipment.id : '';
    modalTitle.textContent = equipment ? '编辑设备' : '录入设备';

    // 清除动态字段
    document.getElementById('extra-fields-container').innerHTML = '';
    document.getElementById('extra-params-input').value = '{}';

    if (equipment) {
        // 回填通用字段
        ['brand', 'model', 'category', 'dimensions', 'weight_kg', 'cost_price', 'description'].forEach(key => {
            const field = form.querySelector(`[name="${key}"]`);
            if (field) field.value = equipment[key] || '';
        });

        // 回填 extra_params
        if (equipment.extra_params) {
            const extra = typeof equipment.extra_params === 'string' ? JSON.parse(equipment.extra_params) : equipment.extra_params;
            document.getElementById('extra-params-input').value = JSON.stringify(extra);
            renderExtraFields(equipment.category, extra);
        } else {
            renderExtraFields(equipment.category);
        }
    } else {
        // 默认渲染第一个类型的字段
        const defaultCategory = form.querySelector('[name="category"]').value || 'speaker';
        renderExtraFields(defaultCategory);
    }

    openModal('equipment-modal');
}

// 渲染类型特定字段
function renderExtraFields(category, values = {}) {
    const container = document.getElementById('extra-fields-container');
    const fields = TYPE_FIELDS[category] || TYPE_FIELDS.other;

    container.innerHTML = fields.map(field => {
        const value = values[field.name] || '';
        const step = field.step ? ` step="${field.step}"` : '';
        const placeholder = field.placeholder ? ` placeholder="${field.placeholder}"` : '';
        return `
            <div class="form-group">
                <label>${field.label}</label>
                <input type="${field.type}" name="extra_${field.name}" value="${value}"${step}${placeholder}>
            </div>
        `;
    }).join('');
}

// 收集 extra_params
function collectExtraParams() {
    const params = {};
    document.querySelectorAll('#extra-fields-container input').forEach(input => {
        const name = input.name.replace('extra_', '');
        if (input.value) {
            params[name] = input.value;
        }
    });
    return params;
}

async function editEquipment(id) {
    try {
        const data = await apiGet(`/equipment/${id}`);
        openEquipmentModal(data);
    } catch (err) {
        showToast('设备加载失败', 'error');
    }
}

async function deleteEquipment(id) {
    if (!confirm('确定删除这个设备？')) return;
    try {
        await apiDelete(`/equipment/${id}`);
        loadEquipment();
        showToast('设备已删除', 'success');
    } catch (err) {
        showToast('删除失败', 'error');
    }
}

// 表单提交
function initForms() {
    // 类型切换事件
    document.getElementById('category-select').addEventListener('change', (e) => {
        const extra = {};
        document.querySelectorAll('#extra-fields-container input').forEach(input => {
            const name = input.name.replace('extra_', '');
            if (input.value) extra[name] = input.value;
        });
        renderExtraFields(e.target.value, extra);
    });

    // 设备表单
    document.getElementById('equipment-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const id = document.getElementById('equipment-id').value;

        // 收集 extra_params
        const extraParams = collectExtraParams();
        formData.set('extra_params', JSON.stringify(extraParams));

        // 空数字字段删除，避免后端 Float 校验失败
        ['cost_price', 'weight_kg'].forEach(key => {
            const value = formData.get(key);
            if (value === '' || value === null || value === undefined) {
                formData.delete(key);
            }
        });

        try {
            if (id) {
                await apiPut(`/equipment/${id}`, formData);
            } else {
                await apiPost('/equipment', formData);
            }
            closeModal('equipment-modal');
            loadEquipment();
            showToast(id ? '设备已更新' : '设备已添加', 'success');
        } catch (err) {
            showToast('保存失败: ' + err.message, 'error');
        }
    });

    // 项目表单
    document.getElementById('project-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const id = document.getElementById('project-id').value;
        const data = Object.fromEntries(formData.entries());

    try {
        if (id) {
            const res = await fetch(API_BASE + `/projects/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (!res.ok) throw new Error('更新失败');
        } else {
            const res = await fetch(API_BASE + '/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (!res.ok) throw new Error('创建失败');
        }
        closeModal('project-modal');
        loadProjects();
        showToast(id ? '方案已更新' : '方案已创建', 'success');
    } catch (err) {
        showToast('保存失败: ' + err.message, 'error');
    }
    });

    // 方案明细表单
    document.getElementById('item-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const editId = document.getElementById('item-edit-id').value;
        const data = Object.fromEntries(formData.entries());
        // 清理空字符串，避免后端 Pydantic 校验失败
        for (const [k, v] of Object.entries(data)) {
            if (v === '') delete data[k];
        }
        data.equipment_id = parseInt(data.equipment_id);
        data.quantity = parseInt(data.quantity) || 1;
        const projectId = document.getElementById('item-project-id').value;

        try {
            if (editId) {
                // 编辑模式：只更新数量、单价、备注
                const updateData = { quantity: data.quantity };
                if (data.unit_price !== undefined) updateData.unit_price = data.unit_price;
                if (data.notes !== undefined) updateData.notes = data.notes;
                const res = await fetch(API_BASE + `/projects/${projectId}/items/${editId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(updateData)
                });
                if (!res.ok) throw new Error('更新失败');
            } else {
                const res = await fetch(API_BASE + `/projects/${projectId}/items`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                if (!res.ok) throw new Error('添加失败');
            }
            // 恢复 select 状态
            document.querySelector('#item-form select[name="equipment_id"]').disabled = false;
            closeModal('item-modal');
            openProjectDetail(projectId);
            showToast(editId ? '设备明细已更新' : '设备已添加到方案', 'success');
        } catch (err) {
            showToast('保存失败: ' + err.message, 'error');
        }
    });
}

// 打开库存弹窗，加载设备列表
async function openInventoryModal(inventory = null) {
    const form = document.getElementById('inventory-form');
    form.reset();
    document.getElementById('inventory-id').value = inventory ? inventory.id : '';
    document.getElementById('inventory-modal-title').textContent = inventory ? '编辑库存' : '添加库存';
    document.getElementById('inventory-equipment-select').innerHTML = '<option value="">-- Loading... --</option>';

    try {
        const data = await apiGet('/equipment');
        const select = document.getElementById('inventory-equipment-select');
        if (data.items.length === 0) {
            select.innerHTML = '<option value="">-- 暂无设备，请先录入 --</option>';
            showToast('设备库为空，请先录入设备', 'info');
            return;
        }
        select.innerHTML = '<option value="">-- 请选择设备 --</option>' +
            data.items.map(e => `<option value="${e.id}">${e.brand} ${e.model} (${formatCategory(e.category)})</option>`).join('');

        if (inventory) {
            form.querySelector('[name="equipment_id"]').value = inventory.equipment_id;
            form.querySelector('[name="quantity"]').value = inventory.quantity;
            form.querySelector('[name="location"]').value = inventory.location || '';
            form.querySelector('[name="status"]').value = inventory.status;
            form.querySelector('[name="serial_number"]').value = inventory.serial_number || '';
            form.querySelector('[name="asset_tag"]').value = inventory.asset_tag || '';
        }

        openModal('inventory-modal');
    } catch (err) {
        console.error('加载设备列表失败:', err);
        showToast('设备列表加载失败', 'error');
    }
}

// 库存表单提交
function initInventoryForm() {
    document.getElementById('inventory-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const id = document.getElementById('inventory-id').value;
        const data = {
            equipment_id: parseInt(formData.get('equipment_id')),
            quantity: parseInt(formData.get('quantity')),
            location: formData.get('location') || null,
            status: formData.get('status'),
            serial_number: formData.get('serial_number') || null,
            asset_tag: formData.get('asset_tag') || null
        };
        if (!data.equipment_id) { showToast('请选择设备', 'error'); return; }
        try {
            if (id) {
                const res = await fetch(API_BASE + `/inventory/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                if (!res.ok) throw new Error('更新失败');
            } else {
                const res = await fetch(API_BASE + '/inventory', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                if (!res.ok) throw new Error('保存失败');
            }
            closeModal('inventory-modal');
            loadInventory();
            showToast(id ? '库存已更新' : '库存记录已添加', 'success');
        } catch (err) {
            showToast('保存失败: ' + (err.message || '未知错误'), 'error');
        }
    });
}

// 加载库存
async function loadInventory() {
    try {
        const data = await apiGet('/inventory');
        renderInventory(data.items || data);
    } catch (err) {
        console.error('加载库存失败:', err);
    }
}

function renderInventory(items) {
    const container = document.getElementById('inventory-list');
    if (items.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">&#9741;</div>
                <h3>暂无库存记录</h3>
                <p>请先录入设备，再添加库存</p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>设备</th>
                    <th>数量</th>
                    <th>位置</th>
                    <th>状态</th>
                    <th>序列号</th>
                    <th>资产标签</th>
                    <th>操作</th>
                </tr>
            </thead>
            <tbody>
                ${items.map(item => `
                    <tr>
                        <td>${item.equipment ? item.equipment.brand + ' ' + item.equipment.model : '-'}</td>
                        <td>${item.quantity}</td>
                        <td>${item.location || '-'}</td>
                        <td><span class="status-badge status-${item.status}">${formatStatus(item.status)}</span></td>
                        <td>${item.serial_number || '-'}</td>
                        <td>${item.asset_tag || '-'}</td>
                        <td>
                        <button class="btn-icon" onclick="editInventory(${item.id})" title="编辑" style="margin-right:6px;">&#9998;</button>
                        <button class="btn btn-danger btn-small" onclick="deleteInventory(${item.id})">删除</button>
                    </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function formatStatus(status) {
    const map = {
        'available': '可用',
        'rented': '已出租',
        'repair': '维修中',
        'sold': '已售出',
        'unavailable': '缺货'
    };
    return map[status] || status;
}

async function deleteInventory(id) {
    if (!confirm('确定删除这条库存记录？')) return;
    try {
        await apiDelete(`/inventory/${id}`);
        loadInventory();
        showToast('库存记录已删除', 'success');
    } catch (err) {
        showToast('删除失败', 'error');
    }
}

async function editInventory(id) {
    try {
        const data = await apiGet('/inventory');
        const item = (data.items || data).find(i => i.id === id);
        if (item) openInventoryModal(item);
    } catch (err) {
        showToast('加载库存信息失败', 'error');
    }
}

// 加载项目
async function loadProjects() {
    try {
        const data = await apiGet('/projects');
        const items = data.items || data;
        renderProjects(items);
        loadStats(items);
    } catch (err) {
        console.error('加载项目失败:', err);
    }
}

async function loadStats(projects) {
    try {
        const equipData = await apiGet('/equipment');
        const equipItems = equipData.items || equipData;

        const now = new Date();
        const thisMonth = projects.filter(p => {
            if (!p.event_date) return false;
            const d = new Date(p.event_date);
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        }).length;

        let totalValue = 0;
        projects.forEach(p => {
            if (p.items) {
                p.items.forEach(i => {
                    totalValue += (i.quantity || 0) * (i.unit_price || 0);
                });
            }
        });

        document.getElementById('stat-projects').textContent = projects.length;
        document.getElementById('stat-equipment').textContent = equipItems.length;
        document.getElementById('stat-monthly').textContent = thisMonth;
        document.getElementById('stat-total-value').textContent = '¥' + totalValue.toLocaleString('zh-CN');
        document.getElementById('stats-dashboard').style.display = 'grid';
    } catch (err) {
        console.error('加载统计数据失败:', err);
    }
}

function renderProjects(items) {
    const container = document.getElementById('project-list');
    if (items.length === 0) {
        document.getElementById('stats-dashboard').style.display = 'none';
        container.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1;">
                <div class="empty-state-icon">&#9998;</div>
                <h3>暂无方案</h3>
                <p>点击"+ 新建方案"开始创建</p>
            </div>
        `;
        return;
    }

    container.innerHTML = items.map(item => `
        <div class="card" onclick="openProjectDetail(${item.id})" style="cursor:pointer;">
            <div class="card-body">
                <h3 style="margin-bottom:8px;">${item.name}</h3>
                <div class="project-stats">
                    <span>&#9835; ${item.items ? item.items.length : 0} 项设备</span>
                    <span>&#9906; ${item.location || '未填写地点'}</span>
                    <span>&#9788; ${item.event_date || '未填写日期'}</span>
                </div>
                <div class="meta">${item.client || '未填写客户'}${item.notes ? ' · ' + item.notes.substring(0, 40) : ''}</div>
            </div>
        </div>
    `).join('');
}

function openProjectModal(project = null) {
    const form = document.getElementById('project-form');
    form.reset();
    document.getElementById('project-id').value = project ? project.id : '';
    document.querySelector('#project-modal h3').textContent = project ? '编辑方案' : '新建方案';

    if (project) {
        Object.keys(project).forEach(key => {
            const field = form.querySelector(`[name="${key}"]`);
            if (field) field.value = project[key] || '';
        });
    }

    openModal('project-modal');
}

async function openProjectDetail(id) {
    try {
        const data = await apiGet(`/projects/${id}`);
        currentProject = data;
        document.getElementById('project-detail-title').textContent = data.name;

        const content = document.getElementById('project-detail-content');
        content.innerHTML = `
            <div class="project-info">
                <p><strong>客户：</strong>${data.client || '-'}</p>
                <p><strong>活动日期：</strong>${data.event_date || '-'}</p>
                <p><strong>地点：</strong>${data.location || '-'}</p>
                <p><strong>备注：</strong>${data.notes || '-'}</p>
            </div>
            <h4 style="margin-bottom:12px;font-size:15px;">设备清单</h4>
            ${data.items && data.items.length > 0 ? `
                <table class="proposal-table">
                    <thead>
                        <tr>
                            <th>设备</th>
                            <th>数量</th>
                            <th>单价</th>
                            <th>小计</th>
                            <th>备注</th>
                            <th>操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.items.map(item => {
                            const subtotal = (item.quantity || 0) * (item.unit_price || 0);
                            return `
                                <tr>
                                    <td>${item.equipment.brand} ${item.equipment.model}</td>
                                    <td>${item.quantity}</td>
                                    <td class="text-right">${item.unit_price ? '¥' + item.unit_price.toFixed(2) : '-'}</td>
                                    <td class="text-right">${item.unit_price ? '¥' + subtotal.toFixed(2) : '-'}</td>
                                    <td>${item.notes || '-'}</td>
                                    <td>
                                        <button class="btn-icon" onclick="editProposalItem(${item.id}, event)" title="编辑" style="margin-right:6px;">&#9998;</button>
                                        <button class="btn btn-danger btn-small" onclick="deleteProposalItem(${item.id}, event)">移除</button>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                    <tfoot>
                        <tr class="total-row">
                            <td colspan="3" class="text-right" style="font-weight:700;">合计</td>
                            <td class="text-right" style="font-weight:700;">
                                ¥${data.items.reduce((sum, item) => sum + (item.quantity || 0) * (item.unit_price || 0), 0).toFixed(2)}
                            </td>
                            <td colspan="2"></td>
                        </tr>
                    </tfoot>
                </table>
            ` : '<p style="color:var(--text-tertiary);padding:20px 0;">暂无设备，点击"+ 添加设备"</p>'}
        `;

        openModal('project-detail-modal');
    } catch (err) {
        showToast('方案详情加载失败', 'error');
    }
}

async function openItemModal(item = null) {
    if (!currentProject) return;

    try {
        document.getElementById('item-form').reset();
        document.getElementById('item-edit-id').value = item ? item.id : '';
        document.getElementById('item-modal-title').textContent = item ? '编辑设备明细' : '添加设备到方案';
        const equipment = await apiGet('/equipment');
        const items = equipment.items || equipment;
        const select = document.querySelector('#item-form select[name="equipment_id"]');
        select.innerHTML = items.map(eq => `<option value="${eq.id}" data-cost="${eq.cost_price || ''}">${eq.brand} ${eq.model}</option>`).join('');

        const priceInput = document.querySelector('#item-form input[name="unit_price"]');
        function autoFillPrice() {
            const selected = select.options[select.selectedIndex];
            const cost = selected ? selected.dataset.cost : '';
            if (cost && !priceInput.value) {
                priceInput.value = cost;
                priceInput.placeholder = '成本价：' + cost;
            }
        }

        if (item) {
            // 编辑模式：回填数据，禁用设备选择
            select.value = item.equipment_id;
            select.disabled = true;
            document.querySelector('#item-form input[name="quantity"]').value = item.quantity;
            document.querySelector('#item-form input[name="unit_price"]').value = item.unit_price || '';
            document.querySelector('#item-form input[name="notes"]').value = item.notes || '';
        } else {
            select.disabled = false;
            autoFillPrice();
            select.onchange = autoFillPrice;
        }

        document.getElementById('item-project-id').value = currentProject.id;
        openModal('item-modal');
    } catch (err) {
        showToast('设备列表加载失败', 'error');
    }
}

async function deleteProposalItem(itemId, event) {
    event.stopPropagation();
    if (!currentProject) return;
    if (!confirm('确定从方案中移除该设备？')) return;

    try {
        await apiDelete(`/projects/${currentProject.id}/items/${itemId}`);
        openProjectDetail(currentProject.id);
        showToast('设备已从方案移除', 'success');
    } catch (err) {
        showToast('移除失败', 'error');
    }
}

function editProposalItem(itemId, event) {
    event.stopPropagation();
    if (!currentProject || !currentProject.items) return;
    const item = currentProject.items.find(i => i.id === itemId);
    if (item) openItemModal(item);
}

function printProposal() {
    if (!currentProject) return;

    // 打开打印页面
    const printWindow = window.open(`/print.html?id=${currentProject.id}`, '_blank');
    if (printWindow) {
        printWindow.focus();
    } else {
        showToast('请允许弹窗以打印方案', 'info');
    }
}

// 编辑方案信息
function editProject() {
    if (!currentProject) return;
    closeModal('project-detail-modal');
    openProjectModal(currentProject);
}

// 删除方案
async function deleteProject() {
    if (!currentProject) return;
    if (!confirm('确定删除这个方案？删除后无法恢复。')) return;
    try {
        await apiDelete(`/projects/${currentProject.id}`);
        closeModal('project-detail-modal');
        loadProjects();
        showToast('方案已删除', 'success');
    } catch (err) {
        showToast('删除失败', 'error');
    }
}
