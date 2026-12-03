import BooleanSetting from "../../components/boolean-setting/boolean-setting.jsx";
import {FormattedMessage} from 'react-intl';
import React from 'react';
import LazyScratchBlocks from "../../../lib/tw-lazy-scratch-blocks.js";

export default (class extends BooleanSetting {
    defaultValue() { return true; }

    getPrimary() {
        return (<FormattedMessage
            defaultMessage="GaiaMod Extension Gallery"
            id="pm.editorSettings.gmGallery.primary"
        />);
    }

    getHelp() {
        return (<FormattedMessage
            defaultMessage="Embeds a list of extensions from gaiawindwave90.github.io/gm-extensions"
            id="pm.editorSettings.gmGallery.help"
        />);
    }
});