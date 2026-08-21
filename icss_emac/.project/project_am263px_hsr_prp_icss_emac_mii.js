let path = require('path');
let fs = require('fs');

let device = "am263px";

// If ../../../../industrial_comms is exist, use ${INDUSTRIAL_COMMUNICATIONS_SDK_PATH}; otherwise fall back to ${MCU_PLUS_SDK_PATH}
const industrialCommsPathExists = fs.existsSync(path.resolve(__dirname, "../../../../industrial_comms"));
const SDK_PATH = industrialCommsPathExists ? "${INDUSTRIAL_COMMUNICATIONS_SDK_PATH}" : "${MCU_PLUS_SDK_PATH}";
const ICSS_EMAC_PATH = industrialCommsPathExists
    ? SDK_PATH + "/source/networking/icss_emac_lld/icss_emac"
    : SDK_PATH + "/source/networking/icss_emac_lld/icss_emac";

const files = {
    common: [
        "icss_emac_learning.c",
        "icss_emac_local.c",
        "icss_emac_statistics.c",
        "icss_emac_stormControl.c",
        "icss_emac.c",
    ],
};

// Industrial Comms SDK does not call addOsIncludes(), so FreeRTOS paths must be explicit
const includes_ind_comms = {
    common: [
        ICSS_EMAC_PATH + "/source",
        "${MCU_PLUS_SDK_PATH}/source/kernel/freertos/FreeRTOS-Kernel/include",
        "${MCU_PLUS_SDK_PATH}/source/kernel/freertos/portable/TI_ARM_CLANG/ARM_CR5F",
        "${MCU_PLUS_SDK_PATH}/source/kernel/freertos/config/am263px/r5f",
    ],
};

// MCU+ SDK calls addOsIncludes() which adds FreeRTOS paths dynamically
const includes_mcu_plus_sdk = {
    common: [
        ICSS_EMAC_PATH + "/source",
    ],
};

const filedirs = {
    common: [
        ICSS_EMAC_PATH + "/source",
    ],
};

const cflags = {
    common: [
        "-mno-unaligned-access",
    ],
};

const defines_r5f = {
    common: [
        "BUILD_HSR_PRP_MII",
    ],
};

const buildOptionCombos = [
    { device: device, cpu: "r5f", cgt: "ti-arm-clang"},
];

function getComponentProperty() {
    let property = {};

    property.dirPath = path.resolve(__dirname, "..");
    property.type = "library";
    property.name = "hsr_prp_icss_emac";
    property.isInternal = false;
    property.tag = "hsr_prp_icss_emac";
    property.buildOptionCombos = buildOptionCombos;

    return property;
}

function getComponentBuildProperty(buildOption) {
    let build_property = {};

    build_property.files = files;
    build_property.includes = industrialCommsPathExists ? includes_ind_comms : includes_mcu_plus_sdk;
    build_property.filedirs = filedirs;
    build_property.cflags = cflags;
    build_property.defines = defines_r5f;

    return build_property;
}

module.exports = {
    getComponentProperty,
    getComponentBuildProperty,
};
